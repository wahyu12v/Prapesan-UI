<?php

namespace App\Http\Controllers\App;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use App\Enums\PoSessionStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StorePoSessionRequest;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Models\Store;
use App\Support\Clock;
use App\Support\Sales;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class PoSessionController extends Controller
{
    public function __construct(private Sales $sales) {}

    public function index(Request $request): View
    {
        $counts = PoSession::query()->groupBy('status')->toBase()->selectRaw('status, count(*) as total')->pluck('total', 'status');
        $sessions = PoSession::query()->when($request->string('status')->toString(), fn (Builder $query, string $status) => $query->where('status', $status))->oldest('id')->get();

        return view('app.sesi-po', ['sessions' => $this->sales->sessionProgress($sessions), 'counts' => $counts]);
    }

    public function create(): View
    {
        $store = Store::current();
        $opens = Clock::now()->addMonthNoOverflow()->startOfMonth()->setTime(8, 0);

        return view('app.sesi-po-baru', [
            'session' => new PoSession([
                'name' => '', 'code' => '', 'opens_at' => $opens, 'closes_at' => $opens->copy()->addDays(9)->setTime(23, 59), 'ready_at' => $opens->copy()->addDays(29),
                'deposit_percent' => $store->deposit_percent, 'deposit_hours' => $store->deposit_hours, 'settlement_days' => $store->settlement_days,
            ]),
            'store' => $store,
            'products' => Product::query()->visible()->orderBy('id')->limit(3)->get(),
            'options' => $this->productOptions(),
            'partnerCount' => Partner::query()->where('status', PartnerStatus::Active)->count(),
        ]);
    }

    public function store(StorePoSessionRequest $request): JsonResponse
    {
        $data = $request->validated();

        $session = DB::transaction(function () use ($data): PoSession {
            $session = PoSession::create(Arr::except($data, 'products') + ['prefix' => $this->uniquePrefix($data['name']), 'short_name' => Str::limit($data['name'], 24, '')]);
            $ids = Product::query()->whereIn('slug', array_column($data['products'], 'slug'))->pluck('id', 'slug');
            $session->products()->attach(collect($data['products'])->mapWithKeys(fn (array $row): array => [$ids[$row['slug']] => ['quota' => $row['quota']]])->all());

            return $session;
        });

        return response()->json([
            'title' => $session->status === PoSessionStatus::Draft ? 'Draf disimpan' : "{$session->name} dijadwalkan",
            'redirect' => route('app.sessions.index'),
        ], 201);
    }

    public function edit(PoSession $poSession): View
    {
        return view('app.sesi-po-baru', [
            'session' => $poSession,
            'store' => Store::current(),
            'products' => $poSession->products()->orderBy('po_session_product.id')->get(),
            'options' => $this->productOptions(),
            'partnerCount' => Partner::query()->where('status', PartnerStatus::Active)->count(),
        ]);
    }

    /**
     * Produk yang sudah dipesan tidak boleh dilepas, dan kuotanya tidak boleh di bawah jumlah pesanan.
     */
    public function update(StorePoSessionRequest $request, PoSession $poSession): JsonResponse
    {
        $data = $request->validated();
        $quotas = array_column($data['products'], 'quota', 'slug');

        DB::transaction(function () use ($poSession, $data, $quotas): void {
            foreach ($poSession->products()->withTrashed()->get() as $product) {
                $booked = $this->booked($poSession, $product);

                if ($booked > ($quotas[$product->slug] ?? 0)) {
                    throw ValidationException::withMessages(['products' => "{$product->name} sudah dipesan {$booked} pcs, kuotanya tidak boleh di bawah itu."]);
                }
            }

            $poSession->update(Arr::except($data, ['products', 'status']));
            $ids = Product::query()->whereIn('slug', array_keys($quotas))->pluck('id', 'slug');
            $poSession->products()->sync($ids->mapWithKeys(fn (int $id, string $slug): array => [$id => ['quota' => $quotas[$slug]]])->all());
        });

        return response()->json(['title' => 'Sesi diperbarui', 'redirect' => route('app.sessions.show', $poSession)]);
    }

    public function show(PoSession $poSession): View
    {
        $sold = OrderItem::query()->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.po_session_id', $poSession->id)->where('orders.status', '!=', OrderStatus::Cancelled)
            ->groupBy('product_id')->selectRaw('product_id, sum(order_items.qty) as qty, sum(order_items.subtotal) as revenue')->toBase()->get()->keyBy('product_id');

        return view('app.sesi-po-detail', [
            'session' => $this->sales->sessionProgress(collect([$poSession]))->first(),
            'products' => $poSession->products()->withTrashed()->orderBy('po_session_product.id')->get(),
            'sold' => $sold,
            'depositsIn' => (int) Invoice::query()->where('type', '!=', Invoice::SETTLEMENT)->where('status', InvoiceStatus::Paid)->whereHas('order', fn (Builder $order) => $order->whereBelongsTo($poSession))->sum('amount'),
            'awaiting' => Order::query()->whereBelongsTo($poSession)->where('status', OrderStatus::AwaitingDeposit)->count(),
            'now' => Clock::now(),
            'store' => Store::current(),
            'options' => $this->productOptions(),
        ]);
    }

    /**
     * Tutup sesi lebih awal: pesanan yang belum bayar DP dibatalkan dan kuotanya dilepas.
     */
    public function close(PoSession $poSession): JsonResponse
    {
        $cancelled = DB::transaction(function () use ($poSession): int {
            $poSession->update(['status' => PoSessionStatus::Closed]);
            $orders = Order::query()->with('items')->whereBelongsTo($poSession)->where('status', OrderStatus::AwaitingDeposit)->get();

            foreach ($orders as $order) {
                $order->update(['status' => OrderStatus::Cancelled]);
                $order->invoices()->whereIn('status', InvoiceStatus::open())->update(['status' => InvoiceStatus::Cancelled]);

                foreach ($order->items as $item) {
                    Product::withTrashed()->whereKey($item->product_id)->where('sold', '>=', $item->qty)->decrement('sold', $item->qty);
                }
            }

            return $orders->count();
        });

        return response()->json(['title' => "{$poSession->name} ditutup", 'desc' => "{$cancelled} pesanan yang belum DP dibatalkan, rekap produksi dikunci"]);
    }

    public function addProduct(Request $request, PoSession $poSession): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', Rule::exists('products', 'name')->whereNull('deleted_at')],
            'quota' => ['required', 'integer', 'min:1', 'max:100000'],
        ], ['name.exists' => 'Produk tidak ditemukan. Pilih dari daftar yang muncul saat mengetik.', 'quota.min' => 'Kuota minimal 1 pcs.']);
        $product = Product::query()->where('name', $data['name'])->firstOrFail();

        if ($poSession->products()->whereKey($product->id)->exists()) {
            throw ValidationException::withMessages(['name' => 'Produk ini sudah ada di sesi.']);
        }

        $poSession->products()->attach($product, ['quota' => $data['quota']]);

        return response()->json(['title' => "{$product->name} ditambahkan", 'desc' => "Kuota {$data['quota']} pcs"], 201);
    }

    public function updateProduct(Request $request, PoSession $poSession, Product $product): JsonResponse
    {
        $booked = $this->booked($poSession, $product);
        $data = $request->validate([
            'quota' => ['required', 'integer', 'min:'.max(1, $booked), 'max:100000'],
            'is_paused' => ['required', 'boolean'],
        ], ['quota.min' => "Kuota tidak boleh di bawah {$booked} pcs yang sudah dipesan."]);
        $poSession->products()->updateExistingPivot($product->id, $data);

        return response()->json([
            'title' => $request->boolean('is_paused') ? "{$product->name} dijeda" : 'Kuota diperbarui',
            'desc' => "{$booked} / {$data['quota']} pcs",
        ]);
    }

    public function removeProduct(PoSession $poSession, Product $product): JsonResponse
    {
        if ($this->booked($poSession, $product) > 0) {
            throw ValidationException::withMessages(['aksi' => 'Produk ini sudah dipesan. Jeda pemesanannya, jangan dihapus dari sesi.']);
        }

        $poSession->products()->detach($product);

        return response()->json(['title' => "{$product->name} dihapus dari sesi"]);
    }

    private function booked(PoSession $session, Product $product): int
    {
        return (int) OrderItem::query()->whereBelongsTo($product)
            ->whereHas('order', fn (Builder $order) => $order->whereBelongsTo($session)->where('status', '!=', OrderStatus::Cancelled))->sum('qty');
    }

    /**
     * @return Collection<int, array{slug: string, name: string, img: string, meta: string, price: int}>
     */
    private function productOptions(): Collection
    {
        return Product::query()->visible()->orderBy('id')->get(['slug', 'name', 'image', 'variant_label', 'price'])
            ->map(fn (Product $product): array => ['slug' => $product->slug, 'name' => $product->name, 'img' => $product->imageUrl(), 'meta' => $product->variant_label, 'price' => $product->price]);
    }

    private function uniquePrefix(string $name): string
    {
        $base = Str::upper(Str::substr(Str::of($name)->ascii()->explode(' ')->map(fn (string $word): string => preg_replace('/[^A-Za-z0-9]/', '', $word)[0] ?? '')->implode(''), 0, 2)) ?: 'PO';

        for ($prefix = $base, $n = 2; PoSession::query()->where('prefix', $prefix)->exists(); $n++) {
            $prefix = Str::substr($base, 0, 2).$n;
        }

        return $prefix;
    }
}
