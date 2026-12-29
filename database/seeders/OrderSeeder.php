<?php

namespace Database\Seeders;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use App\Enums\PoSessionStatus;
use App\Models\CartItem;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\Clock;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class OrderSeeder extends Seeder
{
    /** @var Collection<int, Partner> */
    private Collection $partners;

    /** @var list<array<string, mixed>> */
    private array $orders = [];

    /** @var list<array<string, mixed>> */
    private array $items = [];

    /** @var list<array<string, mixed>> */
    private array $invoices = [];

    private Carbon $now;

    /**
     * Tujuh sesi PO dan 1.000 pesanan yang tersebar di lima sesi yang sudah pernah dibuka.
     */
    public function run(): void
    {
        $this->now = Clock::now()->setTime(10, 47);
        $this->partners = Partner::query()->with('level')->where('status', PartnerStatus::Active)->get()->keyBy('name');

        $lebaranTwo = $this->session('lebaran-2', '2B', 'PO Lebaran · Batch 2', 'Lebaran B2', PoSessionStatus::Open, -7, 4, 28);
        $voal = $this->session('voal-restock', 'HV', 'Hijab Voal Restock', 'Hijab Voal', PoSessionStatus::Open, -7, 12, 30);
        $hampers = $this->session('hampers', 'HL', 'Hampers Lebaran', 'Hampers', PoSessionStatus::Scheduled, 7, 17, 27);
        $syawal = $this->session('syawal', 'KS', 'Koleksi Syawal', 'Syawal', PoSessionStatus::Draft, 24, 33, 53);
        $lebaranOne = $this->session('lebaran-1', '1B', 'PO Lebaran · Batch 1', 'Lebaran B1', PoSessionStatus::Closed, -35, -10, 6);
        $khimar = $this->session('khimar-januari', 'KJ', 'Khimar Januari', 'Khimar Jan', PoSessionStatus::Closed, -63, -38, -25);
        $pashmina = $this->session('pashmina-desember', 'PS', 'Pashmina Desember', 'Pashmina Des', PoSessionStatus::Closed, -97, -66, -60);

        $known = Product::query()->orderBy('id')->limit(8)->get()->toBase()->keyBy('name');
        $pool = fn (array $categories, int $count): Collection => Product::query()->visible()->whereIn('category', $categories)->where('id', '>', 8)->orderBy('id')->limit($count)->get();

        $catalog = [
            [$lebaranTwo, $known->only(['Gamis Alesha', "Khimar Syar'i Nadia", 'Set Zahwa', 'Pashmina Voal', 'Hampers Nastar Premium', 'Serum Glow 20 ml'])->values()->concat($pool(['Gamis', 'Khimar', 'Set'], 8)), 248, 5],
            [$voal, $known->only(['Pashmina Voal'])->values()->concat($pool(['Hijab'], 7)), 70, 17],
            [$lebaranOne, $known->only(['Gamis Alesha', 'Set Zahwa', "Khimar Syar'i Nadia"])->values()->concat($pool(['Gamis', 'Set'], 30)->slice(8)), 290, 0],
            [$khimar, $known->only(["Khimar Syar'i Nadia"])->values()->concat($pool(['Khimar'], 20)->slice(4)), 210, 0],
            [$pashmina, $known->only(['Pashmina Voal'])->values()->concat($pool(['Hijab'], 24)->slice(7)), 182, 0],
        ];

        foreach ($catalog as [$session, $products, $count, $offset]) {
            $this->seedSession($session, $products->values(), $count, $offset);
        }

        $this->persist($catalog);
        $this->attachUpcoming($hampers, $pool(['Hampers'], 6));
        $this->attachUpcoming($syawal, $known->only(['Set Zahwa', 'Gamis Kaila Linen', 'Khimar Aisyah Jersey'])->values());
        $this->seedCart($known);
    }

    private function session(string $code, string $prefix, string $name, string $short, PoSessionStatus $status, int $opens, int $closes, int $ready): PoSession
    {
        return PoSession::create([
            'code' => $code, 'prefix' => $prefix, 'name' => $name, 'short_name' => $short, 'status' => $status,
            'opens_at' => $this->now->copy()->addDays($opens)->setTime(8, 0),
            'closes_at' => $this->now->copy()->addDays($closes)->setTime(23, 59),
            'ready_at' => $this->now->copy()->addDays($ready)->startOfDay(),
        ]);
    }

    /**
     * @param  Collection<int, Product>  $products
     */
    private function seedSession(PoSession $session, Collection $products, int $count, int $offset): void
    {
        $scripted = $this->scriptedOrders($session->code);
        $until = $session->closes_at->min($this->now);
        $span = (int) $session->opens_at->diffInMinutes($until);
        $times = collect(range(1, $count - count($scripted)))->map(fn (): int => (int) ($span * mt_rand(0, 960) / 1000))->sort()->values();
        $names = $this->partners->keys();
        $isOpen = $session->status === PoSessionStatus::Open;

        foreach ($times as $index => $minutes) {
            $orderedAt = $session->opens_at->copy()->addMinutes($minutes);
            $partner = $this->partners[$names[mt_rand(0, $names->count() - 1)]];
            $this->addOrder($session, $products, $offset + $index + 1, $partner, $orderedAt, $this->randomStatus($isOpen, $orderedAt, $session->code), $this->quantityFor($partner->level->name));
        }

        foreach ($scripted as $index => [$name, $qty, $status, $hoursAgo]) {
            $this->addOrder($session, $products, $offset + $times->count() + $index + 1, $this->partners[$name], $this->now->copy()->subMinutes((int) ($hoursAgo * 60)), $status, $qty);
        }
    }

    /**
     * Pesanan yang tampil di desain; ditulis tetap supaya nomor dan statusnya dikenali saat presentasi.
     *
     * @return list<array{string, int, OrderStatus, float}>
     */
    private function scriptedOrders(string $code): array
    {
        return $code === 'lebaran-2' ? [
            ['Hanifa Shop', 10, OrderStatus::Paid, 51],
            ['Rumah Gamis Ummi', 34, OrderStatus::DepositPaid, 50.6],
            ['Fitri Outfit', 3, OrderStatus::Cancelled, 40],
            ['Butik Mawar', 6, OrderStatus::Paid, 26],
            ['Toko Zahwa', 120, OrderStatus::ProofReview, 13.7],
            ['Annisa Hijab', 36, OrderStatus::AwaitingDeposit, 11],
            ['Nisa Collection', 9, OrderStatus::DepositPaid, 5],
            ['Butik Mawar', 8, OrderStatus::AwaitingDeposit, 3.4],
            ['Hanifa Shop', 14, OrderStatus::AwaitingDeposit, 2.6],
            ['Rumah Gamis Ummi', 32, OrderStatus::ProofReview, 1.9],
            ['Nisa Collection', 6, OrderStatus::AwaitingDeposit, 1.2],
            ['Nisa Collection', 12, OrderStatus::DepositPaid, 0.4],
        ] : ($code === 'lebaran-1' ? [['Nisa Collection', 18, OrderStatus::DepositPaid, 530], ['Annisa Hijab', 42, OrderStatus::Paid, 529]]
            : ($code === 'khimar-januari' ? [['Nisa Collection', 12, OrderStatus::Paid, 1180], ['Annisa Hijab', 30, OrderStatus::Paid, 1179]] : []));
    }

    private function randomStatus(bool $isOpen, Carbon $orderedAt, string $code): OrderStatus
    {
        $roll = mt_rand(1, 100);

        if ($isOpen && $orderedAt->diffInHours($this->now) < 24) {
            return $roll <= 45 ? OrderStatus::AwaitingDeposit : ($roll <= 80 ? OrderStatus::ProofReview : OrderStatus::DepositPaid);
        }

        return match (true) {
            $roll <= 5 => OrderStatus::Cancelled,
            $isOpen => $roll <= 88 ? OrderStatus::DepositPaid : OrderStatus::Paid,
            $code === 'lebaran-1' => $roll <= 45 ? OrderStatus::DepositPaid : OrderStatus::Paid,
            default => OrderStatus::Paid,
        };
    }

    private function quantityFor(string $level): int
    {
        return match ($level) {
            'Distributor' => mt_rand(100, 160),
            'Agen' => mt_rand(30, 60),
            'Reseller' => mt_rand(6, 24),
            default => mt_rand(1, 5),
        };
    }

    /**
     * @param  Collection<int, Product>  $products
     */
    private function addOrder(PoSession $session, Collection $products, int $sequence, Partner $partner, Carbon $orderedAt, OrderStatus $status, int $qty): void
    {
        $orderId = count($this->orders) + 1;
        $lines = $this->splitQuantity($qty, min(3, $qty, $products->count()));
        $subtotal = $discount = $weight = 0;
        $used = [];

        foreach ($lines as $lineQty) {
            do {
                $product = $products[min(mt_rand(0, $products->count() - 1), mt_rand(0, $products->count() - 1))];
            } while (isset($used[$product->id]));

            $used[$product->id] = true;
            $sizes = $this->splitSizes($product->sizes, $lineQty);
            $lineTotal = 0;

            foreach ($sizes as $size => $sizeQty) {
                $lineTotal += $sizeQty * $product->priceFor($partner->level, $size);
            }

            $this->items[] = [
                'order_id' => $orderId, 'product_id' => $product->id, 'color' => $product->colors === [] ? '' : $product->colors[mt_rand(0, count($product->colors) - 1)],
                'sizes' => json_encode($sizes), 'qty' => $lineQty, 'price' => $product->priceFor($partner->level), 'subtotal' => $lineTotal,
            ];
            $subtotal += $lineTotal;
            $discount += $lineQty >= Product::BULK_QTY ? $lineQty * Product::BULK_DISCOUNT : 0;
            $weight += $lineQty * $product->weight;
        }

        $courier = $qty >= 100 ? 'JNE Trucking' : (mt_rand(0, 2) ? 'JNE Reguler' : 'J&T Express');
        $shipping = (int) (ceil($weight / 1000) * ($courier === 'JNE Trucking' ? 5500 : 12000));
        $confirmedAt = in_array($status, OrderStatus::confirmed(), true) ? $orderedAt->copy()->addMinutes(mt_rand(5, 20)) : null;
        $stage = $this->stageFor($session, $status);
        $goods = $subtotal - $discount;

        $this->orders[] = [
            'number' => sprintf('PO-%s-%04d', $session->prefix, $sequence), 'partner_id' => $partner->id, 'po_session_id' => $session->id, 'status' => $status->value,
            'stage' => $stage->value, 'qty' => $qty, 'subtotal' => $subtotal, 'discount' => $discount, 'shipping_cost' => $shipping, 'total' => $goods + $shipping,
            'courier' => $courier, 'tracking_number' => in_array($stage, [OrderStage::Shipped, OrderStage::Completed], true) ? 'JP'.mt_rand(1000000000, 2147483647) : null,
            'ordered_at' => $orderedAt, 'proof_uploaded_at' => $status === OrderStatus::ProofReview ? $orderedAt->copy()->addMinutes(37)->min($this->now) : null,
            'confirmed_at' => $confirmedAt, 'created_at' => $orderedAt, 'updated_at' => $confirmedAt ?? $orderedAt,
        ];

        $this->addInvoices($session, $orderId, $status, $orderedAt, $confirmedAt, (int) round($goods / 2), $goods + $shipping);
    }

    private function stageFor(PoSession $session, OrderStatus $status): OrderStage
    {
        return match (true) {
            ! in_array($status, OrderStatus::confirmed(), true) => OrderStage::Waiting,
            $session->code === 'lebaran-1' => $status === OrderStatus::Paid ? OrderStage::Shipped : OrderStage::Production,
            $session->status === PoSessionStatus::Closed => OrderStage::Completed,
            default => OrderStage::Production,
        };
    }

    private function addInvoices(PoSession $session, int $orderId, OrderStatus $status, Carbon $orderedAt, ?Carbon $confirmedAt, int $deposit, int $total): void
    {
        $depositDue = $orderedAt->copy()->addHours(24);
        $methods = ['VA BCA', 'VA Mandiri', 'QRIS', 'Transfer BCA'];
        $this->invoices[] = $this->invoice($orderId, 'DP 50%', $deposit, match ($status) {
            OrderStatus::AwaitingDeposit => $depositDue->isSameDay($this->now) || $depositDue->isBefore($this->now) ? InvoiceStatus::Overdue : InvoiceStatus::Unpaid,
            OrderStatus::ProofReview => InvoiceStatus::ProofReview,
            OrderStatus::Cancelled => InvoiceStatus::Cancelled,
            default => InvoiceStatus::Paid,
        }, $depositDue, $confirmedAt, $orderedAt, $methods[mt_rand(0, 3)]);

        if ($confirmedAt === null) {
            return;
        }

        $settlementDue = $session->ready_at->copy()->subDays($session->settlement_days)->setTime(23, 59);
        $isPaid = $status === OrderStatus::Paid;
        $paidAt = $isPaid ? $confirmedAt->copy()->addDays(mt_rand(1, 14))->min($this->now) : null;
        $this->invoices[] = $this->invoice(
            $orderId, Invoice::SETTLEMENT, $total - $deposit,
            $isPaid ? InvoiceStatus::Paid : ($session->status === PoSessionStatus::Open ? InvoiceStatus::Scheduled : InvoiceStatus::Unpaid),
            $settlementDue, $paidAt, $confirmedAt, $methods[mt_rand(0, 3)],
        );
    }

    /**
     * @return array<string, mixed>
     */
    private function invoice(int $orderId, string $type, int $amount, InvoiceStatus $status, Carbon $due, ?Carbon $paidAt, Carbon $createdAt, string $method): array
    {
        return [
            'order_id' => $orderId, 'type' => $type, 'amount' => $amount, 'status' => $status->value, 'due_at' => $due, 'paid_at' => $paidAt,
            'method' => $paidAt ? $method : null, 'created_at' => $createdAt, 'updated_at' => $paidAt ?? $createdAt,
        ];
    }

    /**
     * @param  list<array{PoSession, Collection<int, Product>, int, int}>  $catalog
     */
    private function persist(array $catalog): void
    {
        usort($this->invoices, fn (array $a, array $b): int => $a['created_at'] <=> $b['created_at']);

        foreach ($this->invoices as $index => $invoice) {
            $this->invoices[$index] = ['number' => 'INV-'.str_pad((string) ($index + 1), 4, '0', STR_PAD_LEFT)] + $invoice;
        }

        foreach (array_chunk($this->orders, 50) as $chunk) {
            Order::insert($chunk);
        }

        foreach (array_chunk($this->items, 100) as $chunk) {
            OrderItem::insert($chunk);
        }

        foreach (array_chunk($this->invoices, 80) as $chunk) {
            Invoice::insert($chunk);
        }

        $sold = fn (?PoSession $session = null): Collection => OrderItem::query()
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.status', '!=', OrderStatus::Cancelled)
            ->when($session, fn ($query) => $query->where('orders.po_session_id', $session->id))
            ->groupBy('product_id')
            ->selectRaw('product_id, sum(order_items.qty) as total')
            ->toBase()
            ->pluck('total', 'product_id');

        foreach ($catalog as [$session, $products]) {
            $counts = $sold($session);
            $session->products()->attach($products->mapWithKeys(fn (Product $product): array => [
                $product->id => ['quota' => $this->roundedQuota((int) ($counts[$product->id] ?? 0))],
            ])->all());
        }

        foreach ($sold() as $productId => $qty) {
            Product::query()->whereKey($productId)->update(['sold' => $qty, 'quota' => $this->roundedQuota((int) $qty)]);
        }
    }

    /** Kuota yang masuk akal untuk jumlah terjual: terisi sekitar 70–95%, dibulatkan ke 50. */
    private function roundedQuota(int $sold): int
    {
        return max(50, (int) (ceil($sold / (mt_rand(70, 95) / 100) / 50) * 50));
    }

    /**
     * @param  Collection<int, Product>  $products
     */
    private function attachUpcoming(PoSession $session, Collection $products): void
    {
        $session->products()->attach($products->mapWithKeys(fn (Product $product): array => [$product->id => ['quota' => mt_rand(4, 6) * 50]])->all());
    }

    /**
     * @param  Collection<string, Product>  $products
     */
    private function seedCart(Collection $products): void
    {
        $partnerId = $this->partners['Nisa Collection']->id;

        foreach ([['Gamis Alesha', 'Dusty Rose', ['S' => 2, 'M' => 4, 'L' => 4, 'XL' => 2]], ["Khimar Syar'i Nadia", 'Navy', ['All size' => 6]], ['Hampers Nastar Premium', '', ['Toples 500 g' => 4]]] as [$name, $color, $sizes]) {
            CartItem::create(['partner_id' => $partnerId, 'product_id' => $products[$name]->id, 'color' => $color, 'sizes' => $sizes]);
        }
    }

    /**
     * @return list<int>
     */
    private function splitQuantity(int $qty, int $maxLines): array
    {
        $lines = [];

        for ($left = mt_rand(1, $maxLines); $left > 1; $left--) {
            $part = max(1, (int) (($qty - array_sum($lines)) * mt_rand(30, 60) / 100));
            $lines[] = $part;
        }

        $lines[] = $qty - array_sum($lines);

        return array_values(array_filter($lines));
    }

    /**
     * @param  list<string>  $sizes
     * @return array<string, int>
     */
    private function splitSizes(array $sizes, int $qty): array
    {
        $result = array_fill_keys($sizes, 0);

        for ($i = 0; $i < $qty; $i++) {
            $result[$sizes[(int) floor((mt_rand(0, count($sizes) * 100 - 1) + mt_rand(0, count($sizes) * 100 - 1)) / 200)]]++;
        }

        return array_filter($result);
    }
}
