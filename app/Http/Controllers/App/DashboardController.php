<?php

namespace App\Http\Controllers\App;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use App\Enums\PoSessionStatus;
use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\Clock;
use App\Support\Sales;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function __construct(private Sales $sales) {}

    public function __invoke(Request $request): View
    {
        $now = Clock::now();
        $month = $this->sales->between($now->copy()->startOfMonth(), $now);
        $lastMonth = $this->sales->between($now->copy()->subMonthNoOverflow()->startOfMonth(), $now->copy()->subMonthNoOverflow());
        $overdue = Invoice::query()->where('status', InvoiceStatus::Overdue);
        $unpaid = Invoice::query()->whereIn('status', [InvoiceStatus::Unpaid, InvoiceStatus::Overdue]);
        $monthOrders = Order::query()->where('ordered_at', '>=', $now->copy()->startOfMonth())->where('status', '!=', OrderStatus::Cancelled);
        $placed = (clone $monthOrders)->count();

        return view('app.index', [
            'now' => $now,
            'openSession' => PoSession::currentlyOpen(),
            'revenue' => $month['revenue'],
            'revenueChange' => $this->sales->change($month['revenue'], $lastMonth['revenue']),
            'previousMonth' => $now->copy()->subMonthNoOverflow()->translatedFormat('F'),
            'depositsIn' => (int) Invoice::query()->where('type', '!=', Invoice::SETTLEMENT)->where('status', InvoiceStatus::Paid)->where('paid_at', '>=', $now->copy()->startOfMonth())->sum('amount'),
            'depositRate' => $placed ? (int) round((clone $monthOrders)->confirmed()->count() / $placed * 100) : 0,
            'overdueCount' => (clone $overdue)->count(),
            'overdueAmount' => (int) (clone $overdue)->sum('amount'),
            'unpaidAmount' => (int) $unpaid->sum('amount'),
            'activePartners' => Partner::query()->where('status', PartnerStatus::Active)->count(),
            'newPartners' => Partner::query()->where('joined_at', '>=', $now->copy()->subWeek())->count(),
            'weeks' => $this->sales->weekly($now, 8),
            'sessions' => $this->sales->sessionProgress(PoSession::query()->whereIn('status', [PoSessionStatus::Open, PoSessionStatus::Scheduled])->oldest('id')->limit(3)->get()),
            'latestOrders' => Order::query()->with('partner.level')->latest('ordered_at')->latest('id')->limit(5)->get(),
            'proofCount' => Order::query()->where('status', OrderStatus::ProofReview)->count(),
            'pendingPartners' => Partner::query()->where('status', PartnerStatus::Pending)->count(),
            'lowQuota' => Product::query()->visible()->where('sold', '>', 0)->orderByRaw('(quota - sold) * 1.0 / quota')->first(),
        ]);
    }

    /**
     * Hasil pencarian cepat (Ctrl+K) untuk mitra, pesanan, dan produk.
     */
    public function search(Request $request): View
    {
        $term = $request->string('q')->trim()->limit(60, '')->toString();

        return view('app.partials.search-results', ['groups' => [
            'MITRA' => Partner::query()->with('level:id,name')->search($term)->orderBy('id')->limit(4)->get()
                ->toBase()->map(fn (Partner $partner): array => ['user', $partner->name, "{$partner->level->name} · {$partner->city}", route('app.partners.show', $partner)]),
            'PESANAN' => Order::query()->with('partner:id,name')->search($term)->latest('ordered_at')->limit(4)->get()
                ->toBase()->map(fn (Order $order): array => ['cart', "{$order->number} · {$order->partner->name}", rp($order->total), route('app.orders.show', $order)]),
            'PRODUK' => Product::query()->search($term)->orderBy('id')->limit($term === '' ? 2 : 4)->get()
                ->toBase()->map(fn (Product $product): array => ['package', $product->name, rp($product->price), route('app.products.edit', $product)]),
        ]]);
    }
}
