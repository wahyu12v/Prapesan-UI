<?php

namespace App\Http\Controllers\App;

use App\Actions\CreateOrder;
use App\Actions\SettleInvoice;
use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\CsvExport;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class OrderController extends Controller
{
    private const PER_PAGE = 10;

    public function index(Request $request): View
    {
        $base = $this->filtered($request, withStatus: false);
        $counts = (clone $base)->groupBy('status')->toBase()->selectRaw('status, count(*) as total')->pluck('total', 'status');

        return view('app.pesanan', [
            'orders' => $this->filtered($request)->with('partner.level')->latest('ordered_at')->latest('id')->paginate(self::PER_PAGE)->withQueryString(),
            'counts' => $counts,
            'sessions' => PoSession::query()->has('orders')->oldest('id')->get(['id', 'code', 'short_name']),
            'partnerNames' => Partner::query()->where('status', 'Aktif')->orderBy('id')->pluck('name'),
            'productNames' => Product::query()->visible()->where('is_orderable', true)->orderBy('id')->pluck('name'),
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        return CsvExport::download(
            'prapesan-pesanan',
            ['No. pesanan', 'Mitra', 'Level', 'Sesi', 'Qty', 'Total', 'Status', 'Tanggal'],
            $this->filtered($request)->with(['partner.level', 'poSession'])->latest('ordered_at')->latest('id'),
            fn (Order $order): array => [
                $order->number, $order->partner->name, $order->partner->level->name, $order->poSession->name,
                $order->qty, $order->total, $order->status->value, $order->ordered_at->format('d/m/Y H:i'),
            ],
        );
    }

    public function show(Order $order): View
    {
        return view('app.pesanan-detail', [
            'order' => $order->load(['partner.level', 'poSession', 'items.product', 'invoices']),
            'deposit' => $order->invoices->first(fn (Invoice $invoice): bool => $invoice->isDeposit()),
            'settlement' => $order->invoices->first(fn (Invoice $invoice): bool => ! $invoice->isDeposit()),
        ]);
    }

    public function store(StoreOrderRequest $request, CreateOrder $createOrder, SettleInvoice $settle): JsonResponse
    {
        $session = PoSession::currentlyOpen();

        if (! $session) {
            throw ValidationException::withMessages(['produk' => 'Belum ada sesi PO yang dibuka.']);
        }

        $partner = Partner::query()->with('level')->where('name', $request->validated('mitra'))->firstOrFail();
        $product = Product::query()->where('name', $request->validated('produk'))->firstOrFail();
        $status = OrderStatus::from($request->validated('status'));

        $order = DB::transaction(function () use ($request, $createOrder, $settle, $session, $partner, $product, $status): Order {
            $order = $createOrder->handle($partner, $session, [[
                'product' => $product,
                'color' => $product->colors[0] ?? '',
                'sizes' => [$product->sizes[0] => (int) $request->validated('qty')],
            ]], 'JNE Reguler', 0, $request->validated('catatan'));

            if ($status !== OrderStatus::AwaitingDeposit) {
                $settle->handle($order->invoices()->firstOrFail(), 'Dicatat manual');
            }

            if ($status === OrderStatus::Paid) {
                $settle->handle($order->invoices()->where('type', Invoice::SETTLEMENT)->firstOrFail(), 'Dicatat manual');
            }

            return $order;
        });

        return response()->json([
            'title' => "Pesanan {$order->number} dibuat",
            'desc' => "{$partner->name} · {$order->qty} pcs · ".rp($order->total),
        ], 201);
    }

    public function confirm(Order $order, SettleInvoice $settle): JsonResponse
    {
        abort_unless(in_array($order->status, OrderStatus::pending(), true), 409, 'Status pesanan ini sudah berubah. Muat ulang halaman.');

        $invoice = $settle->handle($order->invoices()->where('type', '!=', Invoice::SETTLEMENT)->firstOrFail(), 'Transfer BCA');

        return response()->json(['title' => 'DP '.rp($invoice->amount).' dikonfirmasi', 'desc' => 'Pesanan masuk rekap produksi']);
    }

    public function reject(Request $request, Order $order): JsonResponse
    {
        $data = $request->validate(['alasan' => ['required', 'string', 'max:120'], 'pesan' => ['nullable', 'string', 'max:500']]);
        abort_unless($order->status === OrderStatus::ProofReview, 409, 'Status pesanan ini sudah berubah. Muat ulang halaman.');

        DB::transaction(function () use ($order, $data): void {
            $order->update(['status' => OrderStatus::AwaitingDeposit, 'rejection_reason' => $data['alasan'], 'proof_uploaded_at' => null]);
            $order->invoices()->where('status', InvoiceStatus::ProofReview)->update(['status' => InvoiceStatus::Unpaid]);
        });

        return response()->json(['title' => 'Bukti ditolak', 'desc' => 'Status kembali menunggu DP']);
    }

    /**
     * @return Builder<Order>
     */
    private function filtered(Request $request, bool $withStatus = true): Builder
    {
        $statuses = array_filter(explode(',', $request->string('statuses')->toString()));

        return Order::query()
            ->when($request->string('q')->trim()->toString(), fn (Builder $query, string $term) => $query->search($term))
            ->when($request->string('sesi')->toString(), fn (Builder $query, string $code) => $query->whereHas('poSession', fn (Builder $session) => $session->where('code', $code)))
            ->when($withStatus && $request->filled('status'), fn (Builder $query) => $query->where('status', $request->string('status')->toString()))
            ->when($withStatus && $statuses !== [], fn (Builder $query) => $query->whereIn('status', $statuses));
    }
}
