@props(['title' => null, 'active' => '', 'modals' => ''])
@php
    $nav = ['Fitur' => route('fitur'), 'Untuk siapa' => route('home').'#untuk-siapa', 'Harga' => route('harga'), 'Demo' => route('demo'), 'FAQ' => route('home').'#faq'];
@endphp
<x-layouts.base :title="$title">
    <a class="sr-only" href="#konten">Lewati ke konten</a>
    <header class="site-header">
        <div class="container site-header__inner">
            <x-logo />
            <nav class="site-nav" aria-label="Utama">
                @foreach ($nav as $label => $href)
                    <a href="{{ $href }}" @if ($label === $active) aria-current="page" @endif>{{ $label }}</a>
                @endforeach
            </nav>
            <div class="site-header__actions">
                <a href="{{ route('login') }}" class="btn btn--secondary btn--sm"><span>Masuk</span></a>
                <a href="{{ route('register') }}" class="btn btn--primary btn--sm"><span>Coba gratis 14 hari</span></a>
            </div>
            <button class="icon-btn menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu"><x-icon name="menu" /></button>
        </div>
    </header>
    <nav id="mobile-menu" class="mobile-menu" aria-label="Menu mobile">
        @foreach ($nav as $label => $href)
            <a class="mobile-menu__link" href="{{ $href }}">{{ $label }}<x-icon name="chevR" /></a>
        @endforeach
        <div class="stack gap-3 mt-4">
            <a href="{{ route('register') }}" class="btn btn--primary btn--block"><span>Coba gratis 14 hari</span></a>
            <a href="{{ route('login') }}" class="btn btn--secondary btn--block"><span>Masuk</span></a>
        </div>
    </nav>
    <main id="konten">
        {{ $slot }}
    </main>
    <footer class="site-footer">
        <div class="container">
            <div class="site-footer__grid">
                <div class="stack gap-4">
                    <x-logo />
                    <p class="small" style="max-width:320px">Sistem pre order untuk UMKM Indonesia: pesanan, tagihan, dan rekap produksi dalam satu tempat.</p>
                    <a class="row gap-2 small" href="#" data-act="wa"><x-icon name="chat" size="sm" />Konsultasi via WhatsApp</a>
                </div>
                <div>
                    <h4>Produk</h4>
                    <ul>
                        <li><a href="{{ route('fitur') }}">Fitur</a></li>
                        <li><a href="{{ route('harga') }}">Harga</a></li>
                        <li><a href="{{ route('demo') }}">Demo</a></li>
                        <li><a href="{{ route('styleguide') }}">Design system</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Untuk</h4>
                    <ul>
                        @foreach (['Fashion & hijab', 'Kuliner & hampers', 'Skincare lokal', 'Kerajinan'] as $audience)
                            <li><a href="{{ route('home') }}#untuk-siapa">{{ $audience }}</a></li>
                        @endforeach
                    </ul>
                </div>
                <div>
                    <h4>Bantuan</h4>
                    <ul>
                        <li><a href="{{ route('bantuan') }}">Pusat bantuan</a></li>
                        <li><a href="{{ route('privasi') }}">Kebijakan privasi</a></li>
                        <li><a href="{{ route('syarat') }}">Syarat layanan</a></li>
                        <li><a href="{{ route('sitemap') }}">Peta halaman</a></li>
                    </ul>
                </div>
            </div>
            <div class="site-footer__bottom">
                <span>© 2027 Prapesan. Hak cipta dilindungi.</span>
                <span>Dibangun oleh <b>selesaiin.web.id</b></span>
            </div>
        </div>
    </footer>
    {{ $modals }}
</x-layouts.base>
