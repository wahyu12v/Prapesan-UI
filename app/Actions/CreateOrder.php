<?php

namespace App\Actions;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\Clock;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CreateOrder
{
    /**
     * Buat pesanan beserta tagihan DP-nya dan potong kuota produk.
     *
     * @param  list<array{product: Product, color: string, sizes: array<string, int>}>  $lines
     *
     * @throws ValidationException
     */
    public function handle(Partner $partner, PoSession $session, array $lines, string $courier, int $shippingCost, ?string $note = null): Order
    {
        return DB::transaction(function () use ($partner, $session, $lines, $courier, $shippingCost, $note): Order {
            PoSession::query()->whereKey($session->id)->lockForUpdate()->first();

            $items = array_map(fn (array $line): array => $this->price($partner, $line), $lines);
            $subtotal = array_sum(array_column($items, 'subtotal'));
            $discount = array_sum(array_map(
                fn (array $item): int => $item['qty'] >= Product::BULK_QTY ? $item['qty'] * Product::BULK_DISCOUNT : 0,
                $items,
            ));

            $this->reserveQuota($items);

            $now = Clock::now();
            $order = Order::create([
                'number' => $this->nextNumber($session),
                'partner_id' => $partner->id,
                'po_session_id' => $session->id,
                'status' => OrderStatus::AwaitingDeposit,
                'stage' => OrderStage::Waiting,
                'qty' => array_sum(array_column($items, 'qty')),
                'subtotal' => $subtotal,
                'discount' => $discount,
                'shipping_cost' => $shippingCost,
                'total' => $subtotal - $discount + $shippingCost,
                'courier' => $courier,
                'note' => $note,
                'ordered_at' => $now,
            ]);
            $order->items()->createMany($items);
            $order->invoices()->create([
                'number' => Invoice::nextNumber(),
                'type' => "DP {$session->deposit_percent}%",
                'amount' => (int) round(($subtotal - $discount) * $session->deposit_percent / 100),
                'status' => InvoiceStatus::Unpaid,
                'due_at' => $now->copy()->addHours($session->deposit_hours),
            ]);

            return $order;
        });
    }

    /**
     * @param  array{product: Product, color: string, sizes: array<string, int>}  $line
     * @return array{product_id: int, color: string, sizes: array<string, int>, qty: int, price: int, subtotal: int}
     */
    private function price(Partner $partner, array $line): array
    {
        $subtotal = 0;

        foreach ($line['sizes'] as $size => $qty) {
            $subtotal += $qty * $line['product']->priceFor($partner->level, $size);
        }

        return [
            'product_id' => $line['product']->id,
            'color' => $line['color'],
            'sizes' => $line['sizes'],
            'qty' => array_sum($line['sizes']),
            'price' => $line['product']->priceFor($partner->level),
            'subtotal' => $subtotal,
        ];
    }

    /**
     * @param  list<array{product_id: int, qty: int}>  $items
     */
    private function reserveQuota(array $items): void
    {
        foreach ($items as $item) {
            $reserved = Product::query()
                ->whereKey($item['product_id'])
                ->whereRaw('quota - sold >= ?', [$item['qty']])
                ->increment('sold', $item['qty']);

            if ($reserved === 0) {
                $product = Product::query()->find($item['product_id']);

                throw ValidationException::withMessages([
                    'qty' => "Kuota {$product?->name} tidak cukup, sisa {$product?->remaining()} pcs.",
                ]);
            }
        }
    }

    private function nextNumber(PoSession $session): string
    {
        $last = Order::query()->whereBelongsTo($session)->max('number');
        $sequence = $last ? (int) substr($last, -4) + 1 : 1;

        return sprintf('PO-%s-%04d', $session->prefix, $sequence);
    }
}
