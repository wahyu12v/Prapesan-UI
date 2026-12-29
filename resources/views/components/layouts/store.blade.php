@props(['title', 'active' => '', 'back' => null, 'narrow' => false, 'noTabbar' => false, 'heading' => null, 'sub' => null, 'right' => null, 'modals' => ''])
@php
    $store ??= App\Models\Store::current();
    $nav = [
        ['Katalog', 'grid', route('toko.catalog'), 0],
        ['Keranjang', 'cart', route('toko.cart'), $cartCount],
        ['Pesanan', 'package', route('toko.orders'), 0],
        ['Tagihan', 'wallet', route('toko.invoices'), $invoiceCount],
        ['Akun', 'user', route('toko.account'), 0],
    ];
@endphp
<x-layouts.base :$title>
    <a class="sr-only" href="#konten">Lewati ke konten</a>
    <div class="store">
        <header class="store-header">
            <div class="container store-header__inner">
                @if ($back)
                    <a href="{{ $back }}" class="icon-btn" aria-label="Kembali"><x-icon name="chevL" /></a>
                    <div class="stack grow" style="line-height:1.25">
                        <span class="semibold">{{ $heading }}</span>
                        @if ($sub)
                            <span class="xs subtle">{{ $sub }}</span>
                        @endif
                    </div>
                @else
                    <a href="{{ route('toko.catalog') }}" class="row gap-3">
                        <span class="avatar avatar--accent" aria-hidden="true">{{ initials($store->name) }}</span>
                        <span class="stack" style="line-height:1.2">
                            <span class="semibold">{{ $store->name }}</span>
                            <span class="xs subtle">{{ $partner ? "Harga {$partner->level->name} · {$partner->name}" : 'Pre order untuk mitra' }}</span>
                        </span>
                    </a>
                @endif
                <nav class="store-nav" aria-label="Navigasi toko" data-part="store-nav">
                    @foreach ($nav as [$label, $icon, $href, $count])
                        <a href="{{ $href }}" @if ($label === $active) aria-current="page" @endif @if ($label === 'Keranjang') data-cart-link @endif>
                            <x-icon :name="$icon" size="sm" />{{ $label }}
                            @if ($count || $label === 'Keranjang')
                                <span class="count" @if (! $count) hidden @endif>{{ $count }}</span>
                            @endif
                        </a>
                    @endforeach
                </nav>
                <div class="row gap-2" style="margin-left:auto">
                    @if ($right === null)
                        <a class="icon-btn" href="{{ route('toko.notifications') }}" aria-label="Notifikasi"><x-icon name="bell" /><span class="icon-btn__dot"></span></a>
                    @else
                        {{ $right }}
                    @endif
                </div>
            </div>
        </header>
        <main id="konten" @class(['container store-main', 'store-main--narrow' => $narrow]) data-part="main">
            {{ $slot }}
        </main>
        @unless ($noTabbar)
            <nav class="tabbar" aria-label="Navigasi bawah" data-part="tabbar">
                @foreach ($nav as [$label, $icon, $href, $count])
                    <a href="{{ $href }}" @if ($label === $active) aria-current="page" @endif @if ($label === 'Keranjang') data-cart-link @endif>
                        <x-icon :name="$icon" />
                        <span>{{ $label }}</span>
                        @if ($count || $label === 'Keranjang')
                            <span class="count" @if (! $count) hidden @endif>{{ $count }}</span>
                        @endif
                    </a>
                @endforeach
            </nav>
        @endunless
    </div>
    {{ $modals }}
</x-layouts.base>
