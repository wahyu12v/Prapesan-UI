@props(['title', 'active' => '', 'crumbs' => null, 'heading', 'badge' => null, 'sub' => null, 'actions' => null, 'modals' => ''])
@php
    $user = auth()->user();
    $isWarehouse = $user->role === App\Enums\Role::Warehouse;
    $groups = $isWarehouse
        ? ['Analitik' => [['Rekap produksi', 'layers', 'app.rekap', 0]]]
        : [
            '' => [['Beranda', 'home', 'app.dashboard', 0], ['Sesi PO', 'calendar', 'app.sessions.index', 0], ['Pesanan', 'cart', 'app.orders.index', $pendingOrders], ['Tagihan', 'wallet', 'app.invoices.index', $openInvoices]],
            'Katalog' => [['Produk', 'package', 'app.products.index', 0], ['Level harga', 'tag', 'app.levels.index', 0], ['Mitra', 'users', 'app.partners.index', 0]],
            'Analitik' => [['Rekap produksi', 'layers', 'app.rekap', 0], ['Laporan', 'chart', 'app.reports', 0]],
        ];
    $groups['Akun'] = array_values(array_filter([
        $isWarehouse ? null : ['Profil & pengaturan', 'settings', 'app.settings', 0],
        $isWarehouse ? null : ['Tim & akses', 'user', 'app.team', 0],
        $user->role === App\Enums\Role::Owner ? ['Langganan', 'card', 'app.subscription', 0] : null,
        ['Lihat toko', 'globe', 'toko.catalog', 0],
        ['Bantuan', 'chat', 'bantuan', 0],
    ]));
    // Bilah bawah di HP dan tablet: menu harian, sisanya lewat tombol Menu
    $tabs = $isWarehouse
        ? [['Rekap', 'Rekap produksi', 'layers', 'app.rekap', 0], ['Toko', '', 'globe', 'toko.catalog', 0]]
        : [['Beranda', 'Beranda', 'home', 'app.dashboard', 0], ['Pesanan', 'Pesanan', 'cart', 'app.orders.index', $pendingOrders], ['Tagihan', 'Tagihan', 'wallet', 'app.invoices.index', $openInvoices], ['Produk', 'Produk', 'package', 'app.products.index', 0]];
    $plan = $store->plan_period ? 'aktif' : 'uji coba 9 hari';
@endphp
<x-layouts.base :$title :role="$user->role->value">
    <a class="sr-only" href="#konten">Lewati ke konten</a>
    <div class="app">
        <aside class="sidebar" id="menu-utama" aria-label="Navigasi dashboard" data-part="sidebar">
            <div class="sidebar__brand"><x-logo /></div>
            <div class="sidebar__store">
                <span class="avatar avatar--accent" aria-hidden="true" @if ($store->logoUrl()) style="background:center/cover url('{{ $store->logoUrl() }}')" @endif>{{ $store->logoUrl() ? '' : initials($store->name) }}</span>
                <div class="grow">
                    <div class="small strong truncate">{{ $store->name }}</div>
                    <div class="xs subtle">Paket Usaha · {{ $plan }}</div>
                </div>
                <x-icon name="chevD" size="sm" />
            </div>
            <nav class="sidebar__nav">
                @foreach ($groups as $group => $items)
                    @if ($group)
                        <div class="sidebar__label">{{ $group }}</div>
                    @endif
                    @foreach ($items as [$label, $icon, $route, $count])
                        @continue($route === 'app.reports' && ! $user->role->canSeeRevenue())
                        <a class="nav-item" href="{{ route($route) }}" @if ($label === $active) aria-current="page" @endif>
                            @if ($label === $active)
                                <span class="nav-pill" aria-hidden="true"></span>
                            @endif
                            <x-icon :name="$icon" />
                            <span>{{ $label }}</span>
                            @if ($count)
                                <span class="count">{{ $count }}</span>
                            @endif
                        </a>
                    @endforeach
                @endforeach
            </nav>
            <div class="sidebar__foot">
                <div class="sidebar__user">
                    <span class="avatar" aria-hidden="true">{{ initials($user->name) }}</span>
                    <div class="grow">
                        <div class="small semibold truncate">{{ $user->name }}</div>
                        <div class="xs subtle">{{ $user->role->value }}</div>
                    </div>
                    <form method="post" action="{{ route('logout') }}">
                        @csrf
                        <button class="sidebar__logout" type="submit"><x-icon name="logout" size="sm" />Keluar</button>
                    </form>
                </div>
                <div class="sidebar__credit">Dibangun oleh <b>selesaiin.web.id</b></div>
            </div>
        </aside>
        <div class="sidebar-backdrop"></div>
        <div class="main">
            <header class="topbar">
                <span class="topbar__logo"><x-logo /></span>
                @unless ($isWarehouse)
                    <button class="search hide-mobile" data-open="cmdk" aria-label="Buka pencarian">
                        <x-icon name="search" size="sm" />
                        <span class="grow" style="text-align:left">Cari pesanan, produk, mitra…</span>
                        <span class="kbd">Ctrl K</span>
                    </button>
                @endunless
                <div class="topbar__actions">
                    @unless ($isWarehouse)
                        <button class="icon-btn show-mobile" data-open="cmdk" aria-label="Cari" style="display:none"><x-icon name="search" /></button>
                        <x-notifications :items="$notifications" />
                    @endunless
                </div>
            </header>
            <main id="konten" class="content" data-part="main">
                <div class="page-head">
                    <div class="page-head__title">
                        @if ($crumbs)
                            <nav class="crumbs" aria-label="Breadcrumb">{{ $crumbs }}</nav>
                        @endif
                        <div class="row gap-3 wrap">
                            <h1 class="h2">{{ $heading }}</h1>
                            {{ $badge }}
                        </div>
                        @if ($sub)
                            <p class="muted small">{{ $sub }}</p>
                        @endif
                    </div>
                    @if ($actions)
                        <div class="page-head__actions">{{ $actions }}</div>
                    @endif
                </div>
                {{ $slot }}
            </main>
        </div>
        <nav class="app-bar" aria-label="Menu bawah" data-part="tabbar">
            @foreach ($tabs as [$label, $key, $icon, $route, $count])
                <a class="app-bar__item" href="{{ route($route) }}" @if ($key === $active) aria-current="page" @endif>
                    <span class="app-bar__icon"><x-icon :name="$icon" />@if ($count)<span class="count">{{ $count }}</span>@endif</span>
                    <span>{{ $label }}</span>
                </a>
            @endforeach
            <button class="app-bar__item" type="button" data-sidebar-toggle aria-expanded="false" aria-controls="menu-utama">
                <span class="app-bar__icon"><x-icon name="menu" /></span>
                <span>Menu</span>
            </button>
            @unless ($isWarehouse)
                <a class="app-bar__item app-bar__item--action" href="{{ route('app.sessions.create') }}">
                    <span class="app-bar__icon"><x-icon name="plus" /></span>
                    <span>Buka PO</span>
                </a>
            @endunless
        </nav>
    </div>
    <div data-part="modals">{{ $modals }}</div>
    @unless ($isWarehouse)
        <x-command-palette />
    @endunless
</x-layouts.base>
