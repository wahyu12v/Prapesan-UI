<?php

namespace App\Http\Controllers\App;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\Clock;
use App\Support\Sales;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ReportController extends Controller
{
    /** Rentang laporan yang bisa dipilih. */
    private const PERIODS = ['7' => '7 hari', '30' => '30 hari', '90' => '3 bulan', 'tahun' => 'Tahun ini'];

    public function __construct(private Sales $sales) {}

    public function sales(Request $request): View
    {
        $period = array_key_exists($request->string('periode')->toString(), self::PERIODS) ? $request->string('periode')->toString() : '30';
        $to = Clock::now();
        $from = $period === 'tahun' ? $to->copy()->startOfYear() : $to->copy()->subDays((int) $period);
        $previousFrom = $from->copy()->subSeconds((int) $from->diffInSeconds($to));
        $current = $this->sales->between($from, $to);
        $previous = $this->sales->between($previousFrom, $from);

        return view('app.laporan', [
            'periods' => self::PERIODS,
            'period' => $period,
            'current' => $current,
            'previous' => $previous,
            'average' => $current['orders'] ? intdiv($current['revenue'], $current['orders']) : 0,
            'revenueChange' => $this->sales->change($current['revenue'], $previous['revenue']),
            'averageChange' => $this->sales->change($current['revenue'] / max(1, $current['orders']), $previous['revenue'] / max(1, $previous['orders'])),
            'topProducts' => $this->sales->topProducts($from, $to, 5),
            'topPartners' => $this->sales->topPartners($from, $to, 5),
        ]);
    }

    /**
     * Rekap produksi: jumlah per warna dan ukuran untuk satu produk dalam satu sesi.
     */
    public function production(Request $request): View
    {
        $sessions = PoSession::query()->has('orders')->oldest('id')->get();
        $session = $sessions->firstWhere('code', $request->string('sesi')->toString()) ?? $sessions->first();
        $confirmed = fn (Builder $order) => $order->where('po_session_id', $session?->id)->whereIn('status', OrderStatus::confirmed());
        $products = Product::withTrashed()->whereHas('orderItems', fn (Builder $items) => $items->whereHas('order', $confirmed))->orderBy('id')->get();
        $product = $products->firstWhere('slug', $request->string('produk')->toString()) ?? $products->first();
        $matrix = [];

        foreach ($product ? OrderItem::query()->whereBelongsTo($product)->whereHas('order', $confirmed)->get() : [] as $item) {
            $color = $item->color ?: 'Tanpa warna';

            foreach ($item->sizes as $size => $qty) {
                $matrix[$color][$size] = ($matrix[$color][$size] ?? 0) + $qty;
            }
        }

        uksort($matrix, fn (string $a, string $b): int => array_search($a, $product->colors, true) <=> array_search($b, $product->colors, true));

        $total = array_sum(array_map(array_sum(...), $matrix));

        return view('app.rekap', [
            'now' => Clock::now(),
            'sessions' => $sessions,
            'session' => $session,
            'products' => $products,
            'product' => $product,
            'matrix' => $matrix,
            'total' => $total,
            'materials' => $product ? $this->materials($product, $total) : [],
        ]);
    }

    /**
     * Perkiraan bahan per kategori: meter kain dan jumlah kancing untuk satu pcs.
     *
     * @return array<string, string>
     */
    private function materials(Product $product, int $total): array
    {
        [$fabric, $buttons] = match ($product->category) {
            'Gamis' => [2.4, 8],
            'Set' => [3.2, 6],
            'Khimar' => [1.6, 0],
            'Hijab' => [1.5, 0],
            default => [0, 0],
        };

        return array_filter([
            'Kain' => $fabric ? angka(ceil($total * $fabric)).' m' : null,
            'Kancing' => $buttons ? angka($total * $buttons).' pcs' : null,
            'Label & hangtag' => angka($total).' set',
        ]);
    }
}
