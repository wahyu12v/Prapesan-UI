<?php

namespace App\Http\Controllers\Toko;

use App\Actions\CreateOrder;
use App\Actions\SettleInvoice;
use App\Enums\PartnerStatus;
use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Invoice;
use App\Models\Partner;
use App\Models\PoSession;
use App\Support\CartSummary;
use App\Support\Clock;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class CheckoutController extends Controller
{
    /** Pilihan kirim: [ongkir per kg, keterangan]. */
    public const COURIERS = [
        'JNE Reguler' => [12000, 'Estimasi 2–3 hari setelah ready'],
        'J&T Express' => [11000, 'Estimasi 2–4 hari setelah ready'],
        'Ambil di toko' => [0, 'Pekanbaru'],
    ];

    public function create(Request $request): View|RedirectResponse
    {
        $cart = CartSummary::for($this->partner($request));

        if ($cart->qty === 0) {
            return redirect()->route('toko.cart');
        }

        return view('store.checkout', ['cart' => $cart, 'session' => PoSession::currentlyOpen(), 'shipping' => $this->shippingCosts($cart)]);
    }

    public function store(Request $request, CreateOrder $createOrder): JsonResponse
    {
        $data = $request->validate([
            'kirim' => ['required', Rule::in(array_keys(self::COURIERS))],
            'catatan' => ['nullable', 'string', 'max:500'],
        ]);
        $partner = $this->partner($request);
        $session = PoSession::currentlyOpen();
        $cart = CartSummary::for($partner);
        $this->ensureCanOrder($partner, $session, $cart);

        $order = DB::transaction(function () use ($createOrder, $partner, $session, $cart, $data) {
            $lines = $cart->items->filter(fn (CartItem $item): bool => $item->qty() > 0)->map(fn (CartItem $item): array => [
                'product' => $item->product, 'color' => $item->color, 'sizes' => array_filter($item->sizes),
            ])->values()->all();
            $order = $createOrder->handle($partner, $session, $lines, $data['kirim'], $this->shippingCosts($cart)[$data['kirim']], $data['catatan'] ?? null);
            $partner->cartItems()->delete();

            return $order;
        });

        return response()->json(['redirect' => route('toko.payment', $order->invoices()->firstOrFail())], 201);
    }

    public function payment(Request $request, Invoice $invoice): View|RedirectResponse
    {
        $this->ensureOwned($request, $invoice);

        if (! $invoice->status->isOpen()) {
            return redirect()->route('toko.invoices');
        }

        return view('store.bayar', [
            'invoice' => $invoice,
            'secondsLeft' => max(0, (int) Clock::now()->diffInSeconds($invoice->due_at)),
        ]);
    }

    /**
     * Simulasi pembayaran: belum ada payment gateway, jadi tombol "Saya sudah bayar" langsung menandai lunas.
     * Di luar mode demo tombol ini ditolak supaya tagihan tidak bisa dilunasi tanpa uang masuk.
     */
    public function pay(Request $request, Invoice $invoice, SettleInvoice $settle): JsonResponse
    {
        $this->ensureOwned($request, $invoice);
        abort_unless(config('prapesan.demo'), 403, 'Pembayaran online belum aktif. Hubungi penjual untuk konfirmasi.');

        $settle->handle($invoice, 'VA BCA');

        return response()->json(['redirect' => route('toko.success', $invoice)]);
    }

    public function success(Request $request, Invoice $invoice): View
    {
        $this->ensureOwned($request, $invoice);

        return view('store.sukses', ['invoice' => $invoice, 'settlement' => $invoice->order->invoices()->where('type', Invoice::SETTLEMENT)->first()]);
    }

    private function ensureCanOrder(Partner $partner, ?PoSession $session, CartSummary $cart): void
    {
        $minimum = $partner->level->min_qty;
        $message = match (true) {
            $partner->status !== PartnerStatus::Active => 'Akunmu masih menunggu persetujuan penjual.',
            $session === null => 'PO sedang ditutup. Tunggu sesi berikutnya ya.',
            $cart->qty === 0 => 'Keranjang masih kosong.',
            $cart->qty < $minimum => "Minimal belanja level {$partner->level->name} {$minimum} pcs per PO. Tambah ".($minimum - $cart->qty).' pcs lagi.',
            default => null,
        };

        if ($message) {
            throw ValidationException::withMessages(['cart' => $message]);
        }
    }

    /**
     * @return array<string, int>
     */
    private function shippingCosts(CartSummary $cart): array
    {
        $kilograms = (int) ceil($cart->items->sum(fn (CartItem $item): int => $item->qty() * $item->product->weight) / 1000);

        return array_map(fn (array $courier): int => $courier[0] * $kilograms, self::COURIERS);
    }

    private function ensureOwned(Request $request, Invoice $invoice): void
    {
        abort_unless($invoice->load('order.poSession')->order->partner_id === $this->partner($request)->id, 404);
    }

    private function partner(Request $request): Partner
    {
        return $request->attributes->get('partner');
    }
}
