@php($couriers = App\Http\Controllers\Toko\CheckoutController::COURIERS)
<x-layouts.store title="Checkout" active="Keranjang" :back="route('toko.cart')">
    <x-slot:heading>Checkout</x-slot>
    <x-slot:sub>{{ $cart->qty }} pcs · {{ $session?->name ?? 'PO sedang ditutup' }}</x-slot>

    <div class="layout-aside">
        <div class="stack gap-6">
            <section class="card">
                <div class="card__head">
                    <h2 class="h4">Alamat pengiriman</h2>
                    <button data-act="address-edit" data-partner="{{ json_encode($partner->only(['phone', 'postal_code', 'address', 'city', 'province'])) }}" data-url="{{ route('toko.account.update') }}" type="button" class="card-link">Ubah</button>
                </div>
                <div class="card__body stack gap-1 small">
                    <span class="semibold">{{ $partner->name }} · {{ $partner->maskedPhone() }}</span>
                    <span class="muted">{{ $partner->address }}, {{ $partner->city }}{{ $partner->province ? ", {$partner->province} {$partner->postal_code}" : '' }}</span>
                </div>
            </section>
            <section class="card">
                <div class="card__head"><h2 class="h4">Pengiriman</h2></div>
                <div class="card__body stack gap-3">
                    @foreach ($shipping as $courier => $cost)
                        <label class="option-card row between" style="flex-direction:row;align-items:center;position:relative">
                            <input type="radio" name="kirim" value="{{ $courier }}" data-cost="{{ $cost }}" @checked($loop->first)>
                            <span class="stack">
                                <span class="semibold">{{ $courier }}</span>
                                <span class="xs muted">{{ $couriers[$courier][1] }}</span>
                            </span>
                            <span class="semibold">{{ $cost ? rp($cost) : 'Gratis' }}</span>
                        </label>
                    @endforeach
                    <p class="xs subtle">Ongkir ditagih bersama pelunasan.</p>
                </div>
            </section>
            <section class="card">
                <div class="card__head"><h2 class="h4">Metode bayar DP</h2></div>
                <div class="card__body grid grid-2" style="gap:10px">
                    @foreach ([['card', 'Virtual Account', 'BCA, BNI, BRI, Mandiri'], ['qr', 'QRIS', 'Semua e-wallet & m-banking']] as [$icon, $name, $info])
                        <label class="option-card" style="position:relative">
                            <input type="radio" name="bayar" @checked($loop->first)>
                            <span class="icon-box icon-box--accent icon-box--sm"><x-icon :name="$icon" size="sm" /></span>
                            <span class="semibold">{{ $name }}</span>
                            <span class="xs muted">{{ $info }}</span>
                        </label>
                    @endforeach
                </div>
            </section>
            <div class="field">
                <label class="label" for="c-note">Catatan untuk penjual <span class="opt">(opsional)</span></label>
                <textarea class="textarea" id="c-note" name="catatan" maxlength="500" placeholder="Contoh: tolong pisahkan per ukuran"></textarea>
            </div>
        </div>
        <div class="stack gap-4">
            <section class="card card--raised">
                <div class="card__head"><h2 class="h4">Ringkasan</h2></div>
                <div class="card__body stack gap-3">
                    <x-kv label="Subtotal ({{ $cart->qty }} pcs)">{{ rp($cart->subtotal) }}</x-kv>
                    <x-kv label="Diskon jumlah">{{ $cart->discount ? '− ' : '' }}{{ rp($cart->discount) }}</x-kv>
                    <div class="kv"><span>Ongkir (ditagih saat pelunasan)</span><span data-shipping>{{ rp(reset($shipping)) }}</span></div>
                    <hr class="divider">
                    <div class="kv kv--total"><span>Total</span><span data-grand-total data-goods="{{ $cart->total() }}">{{ rp($cart->total() + reset($shipping)) }}</span></div>
                    <div class="kv"><span><b>Bayar sekarang (DP {{ $cart->depositPercent }}%)</b></span><span><b>{{ rp($cart->deposit()) }}</b></span></div>
                    <button class="btn btn--primary btn--lg btn--block" type="button" data-act="checkout" data-url="{{ route('toko.checkout.store') }}"><span>Bayar DP sekarang</span></button>
                </div>
            </section>
            <p class="xs subtle row start gap-2">
                <x-icon name="shield" size="sm" />
                Dengan membayar, kamu setuju pesanan PO tidak bisa dibatalkan setelah PO ditutup.
            </p>
        </div>
    </div>
</x-layouts.store>
