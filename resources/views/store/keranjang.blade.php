@php($bulk = $cart->items->filter(fn ($item) => $item->bulkDiscount() > 0))
<x-layouts.store title="Keranjang" active="Keranjang">
    <h1 class="h1 hide-mobile">Keranjang</h1>
    @if ($cart->items->isEmpty())
        <div class="card empty">
            <span class="icon-box icon-box--accent icon-box--lg icon-box--round"><x-icon name="cart" /></span>
            <p>Keranjangmu masih kosong.</p>
            <a class="btn btn--primary" href="{{ route('toko.catalog') }}"><span>Lihat katalog</span></a>
        </div>
    @else
        <div class="layout-aside">
            <div class="stack gap-3">
                @foreach ($cart->items as $item)
                    <article class="card row start gap-4" style="padding:14px" data-url="{{ route('toko.cart.update', $item) }}">
                        <img class="thumb" style="width:84px;height:84px" src="{{ $item->product->imageUrl() }}" alt="{{ $item->product->name }}" loading="lazy" width="400" height="400">
                        <div class="stack gap-1 grow">
                            <div class="row between start gap-2">
                                <span class="semibold">{{ $item->product->name }}</span>
                                <button data-act="cart-remove" data-restore="{{ route('toko.cart.store') }}" class="icon-btn" type="button" style="width:32px;height:32px;border:0" aria-label="Hapus {{ $item->product->name }}"><x-icon name="trash" size="sm" /></button>
                            </div>
                            <span class="xs subtle" data-variant>@include('store.partials.variant', ['item' => $item])</span>
                            <div class="row between wrap gap-2 mt-2">
                                <x-qty label="Jumlah {{ $item->product->name }}" :value="$item->qty()" />
                                <span class="price">{{ rp($item->subtotal($partner->level)) }}</span>
                            </div>
                        </div>
                    </article>
                @endforeach
                @if ($bulk->isNotEmpty())
                    <div class="alert alert--success"><x-icon name="tag" size="sm" /><span>Diskon jumlah aktif untuk {{ $bulk->map(fn ($item) => $item->product->name)->unique()->join(', ', ' dan ') }} (≥ 12 pcs).</span></div>
                @endif
            </div>
            <section class="card card--raised">
                <div class="card__head"><h2 class="h4">Ringkasan</h2></div>
                <div class="card__body stack gap-3">
                    <div class="kv"><span>Subtotal (<span data-cart="qty">{{ $cart->qty }}</span> pcs)</span><span data-cart="subtotal">{{ rp($cart->subtotal) }}</span></div>
                    <div class="kv"><span>Diskon jumlah</span><span data-cart="discount">{{ $cart->discount ? '− ' : '' }}{{ rp($cart->discount) }}</span></div>
                    <hr class="divider">
                    <div class="kv kv--total"><span>Total</span><span data-cart="total">{{ rp($cart->total()) }}</span></div>
                    <div class="kv"><span><b>Bayar sekarang (DP {{ $cart->depositPercent }}%)</b></span><span><b data-cart="deposit">{{ rp($cart->deposit()) }}</b></span></div>
                    <a class="btn btn--primary btn--lg btn--block" href="{{ route('toko.checkout') }}"><span>Lanjut ke checkout</span></a>
                </div>
            </section>
        </div>
    @endif
</x-layouts.store>
