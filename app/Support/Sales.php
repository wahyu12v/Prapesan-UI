<?php

namespace App\Support;

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class Sales
{
    /**
     * Omzet = nilai barang (tanpa ongkir) dari pesanan yang DP-nya sudah lunas.
     *
     * @return array{revenue: int, orders: int, partners: int}
     */
    public function between(Carbon $from, Carbon $to): array
    {
        $row = Order::query()->confirmed()->whereBetween('ordered_at', [$from, $to])
            ->selectRaw('coalesce(sum(subtotal - discount), 0) as revenue, count(*) as orders, count(distinct partner_id) as partners')
            ->toBase()->first();

        return ['revenue' => (int) $row->revenue, 'orders' => (int) $row->orders, 'partners' => (int) $row->partners];
    }

    /** Perubahan dalam persen, atau null bila tidak ada pembanding. */
    public function change(int|float $current, int|float $previous): ?int
    {
        return $previous > 0 ? (int) round(($current - $previous) / $previous * 100) : null;
    }

    /**
     * Omzet per minggu dalam juta rupiah, minggu berjalan di akhir.
     *
     * @return Collection<int, array{label: string, value: int, height: int, active: bool}>
     */
    public function weekly(Carbon $now, int $count): Collection
    {
        $start = $now->copy()->startOfWeek()->subWeeks($count - 1);
        $orders = Order::query()->confirmed()->whereBetween('ordered_at', [$start, $now])->toBase()->get(['ordered_at', 'subtotal', 'discount']);
        $totals = $orders->groupBy(fn (object $order): string => Carbon::parse($order->ordered_at)->startOfWeek()->toDateString())
            ->map(fn (Collection $week): float => $week->sum(fn (object $order): int => $order->subtotal - $order->discount) / 1_000_000);
        $peak = max(1, $totals->max() ?? 0);

        return collect(range(0, $count - 1))->map(function (int $offset) use ($start, $totals, $peak): array {
            $week = $start->copy()->addWeeks($offset);
            $value = $totals[$week->toDateString()] ?? 0;

            return ['label' => $week->translatedFormat('j M'), 'value' => (int) round($value), 'height' => max(4, (int) round($value / $peak * 164)), 'active' => $value > 0 && $value >= $peak];
        });
    }

    /**
     * Tempelkan kuota, pcs terpesan, omzet, dan jumlah mitra ke setiap sesi.
     *
     * @param  Collection<int, PoSession>  $sessions
     * @return Collection<int, PoSession>
     */
    public function sessionProgress(Collection $sessions): Collection
    {
        $ids = $sessions->pluck('id');
        $quota = \DB::table('po_session_product')->whereIn('po_session_id', $ids)->groupBy('po_session_id')->selectRaw('po_session_id, sum(quota) as quota')->pluck('quota', 'po_session_id');
        $stats = Order::query()->whereIn('po_session_id', $ids)->where('status', '!=', OrderStatus::Cancelled)->groupBy('po_session_id')
            ->selectRaw('po_session_id, sum(qty) as qty, sum(subtotal - discount) as revenue, count(distinct partner_id) as partners')->toBase()->get()->keyBy('po_session_id');

        return $sessions->each(function (PoSession $session) use ($quota, $stats): void {
            $session->setAttribute('quota', (int) ($quota[$session->id] ?? 0));
            $session->setAttribute('booked', (int) ($stats[$session->id]->qty ?? 0));
            $session->setAttribute('revenue', (int) ($stats[$session->id]->revenue ?? 0));
            $session->setAttribute('buyers', (int) ($stats[$session->id]->partners ?? 0));
            $session->setAttribute('percent', $session->quota > 0 ? min(100, $session->booked / $session->quota * 100) : 0);
        });
    }

    /**
     * @return Collection<int, array{product: Product, qty: int, percent: float}>
     */
    public function topProducts(Carbon $from, Carbon $to, int $limit): Collection
    {
        $rows = OrderItem::query()->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->whereIn('orders.status', OrderStatus::confirmed())->whereBetween('orders.ordered_at', [$from, $to])
            ->groupBy('product_id')->selectRaw('product_id, sum(order_items.qty) as total')->orderByDesc('total')->limit($limit)->toBase()->get();
        $products = Product::withTrashed()->findMany($rows->pluck('product_id'))->keyBy('id');
        $peak = max(1, (int) $rows->max('total'));

        return $rows->map(fn (object $row): array => ['product' => $products[$row->product_id], 'qty' => (int) $row->total, 'percent' => $row->total / $peak * 100]);
    }

    /**
     * @return Collection<int, Partner>
     */
    public function topPartners(Carbon $from, Carbon $to, int $limit): Collection
    {
        $period = fn ($orders) => $orders->confirmed()->whereBetween('ordered_at', [$from, $to]);

        return Partner::query()->with('level')->whereHas('orders', $period)->withSum(['orders as spending' => $period], 'total')->orderByDesc('spending')->limit($limit)->get();
    }
}
