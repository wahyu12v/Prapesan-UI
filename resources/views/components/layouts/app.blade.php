@props(['title', 'active' => '', 'crumbs' => null, 'heading', 'badge' => null, 'sub' => null, 'actions' => null, 'modals' => ''])
@php
    $user = auth()->user();
    $isWarehouse = $user->role === App\Enums\Role::Warehouse;
    $groups = $isWarehouse
        ? ['ANALITIK' => [['Rekap produksi', 'layers', 'app.rekap', 0]]]
        : [
            '' => [['Beranda', 'home', 'app.dashboard', 0], ['Sesi PO', 'calendar', 'app.sessions.index', 0], ['Pesanan', 'cart', 'app.orders.index', $pendingOrders], ['Tagihan', 'wallet', 'app.invoices.index', $openInvoices]],
            'KATALOG' => [['Produk', 'package', 'app.products.index', 0], ['Level harga', 'tag', 'app.levels.index', 0], ['Mitra', 'users', 'app.partners.index', 0]],
            'ANALITIK' => [['Rekap produksi', 'layers', 'app.rekap', 0], ['Laporan', 'chart', 'app.reports', 0]],
        ];
    $plan = $store->plan_period ? 'aktif' : 'uji coba 9 hari';
@endphp
<x-layouts.base :$title :role="$user->role->value">
    <a class="sr-only" href="#konten">Lewati ke konten</a>
    <div class="app">
        <aside class="sidebar" aria-label="Navigasi dashboard" data-part="sidebar">
            <div class="sidebar__brand"><x-logo /></div>
            <div class="sidebar__store">
                <span class="avatar avatar--accent" aria-hidden="true" @if ($store->logoUrl()) style="background:center/cover url('{{ $store->logoUrl() }}')" @endif>{{ $store->logoUrl() ? '' : initials($store->name) }}</span>
                <div class="grow">
                    <div class="small strong truncate">{{ $store->name }}</div>
                    <div class="xs subtle">Paket Usaha · {{ $plan }}</div>
                </div>
                <x-icon name="chevD" size="sm" />
            </div>
            <nav class="stack gap-1">
                @foreach ($groups as $group => $items)
                    @if ($group)
                        <div class="sidebar__label">{{ $group }}</div>
                    @endif
                    @foreach ($items as [$label, $icon, $route, $count])
                        @continue($route === 'app.reports' && ! $user->role->canSeeRevenue())
                        <a class="nav-item" href="{{ route($route) }}" @if ($label === $active) aria-current="page" @endif>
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
                @unless ($isWarehouse)
                    <a class="nav-item" href="{{ route('app.settings') }}" @if ($active === 'Pengaturan') aria-current="page" @endif><x-icon name="settings" /><span>Pengaturan</span></a>
                @endunless
                @owner
                    <a class="nav-item" href="{{ route('app.subscription') }}" @if ($active === 'Langganan') aria-current="page" @endif><x-icon name="card" /><span>Langganan</span></a>
                @endowner
                <div class="sidebar__credit">Dibangun oleh <b>selesaiin.web.id</b></div>
            </div>
        </aside>
        <div class="sidebar-backdrop"></div>
        <div class="main">
            <header class="topbar">
                <button class="icon-btn show-mobile" data-sidebar-toggle aria-label="Buka navigasi" style="display:none"><x-icon name="menu" /></button>
                @unless ($isWarehouse)
                    <button class="search hide-mobile" data-open="cmdk" aria-label="Buka pencarian">
                        <x-icon name="search" size="sm" />
                        <span class="grow" style="text-align:left">Cari pesanan, produk, mitra…</span>
                        <span class="kbd">Ctrl K</span>
                    </button>
                @endunless
                <div class="topbar__actions">
                    <a href="{{ route('toko.catalog') }}" class="btn btn--secondary btn--sm hide-mobile"><x-icon name="globe" size="sm" /><span>Lihat toko</span></a>
                    @unless ($isWarehouse)
                        <button class="icon-btn show-mobile" data-open="cmdk" aria-label="Cari" style="display:none"><x-icon name="search" /></button>
                        <x-notifications :items="$notifications" />
                    @endunless
                    <details class="dropdown">
                        <summary class="user-btn" aria-label="Menu akun">
                            <span class="avatar" aria-hidden="true">{{ initials($user->name) }}</span>
                            <span class="stack hide-mobile" style="line-height:1.2">
                                <span class="small semibold">{{ $user->name }}</span>
                                <span class="xs subtle">{{ $user->role->value }}</span>
                            </span>
                        </summary>
                        <div class="dropdown__menu">
                            @unless ($isWarehouse)
                                <a class="dropdown__item" href="{{ route('app.settings') }}"><x-icon name="user" size="sm" />Profil</a>
                                <a class="dropdown__item" href="{{ route('app.team') }}"><x-icon name="users" size="sm" />Tim &amp; akses</a>
                            @endunless
                            <a class="dropdown__item" href="{{ route('bantuan') }}"><x-icon name="chat" size="sm" />Bantuan</a>
                            <hr class="divider" style="margin:6px 0">
                            <form method="post" action="{{ route('logout') }}">
                                @csrf
                                <button class="dropdown__item dropdown__item--danger w-full" type="submit"><x-icon name="logout" size="sm" />Keluar</button>
                            </form>
                        </div>
                    </details>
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
    </div>
    {{ $modals }}
    @unless ($isWarehouse)
        <x-command-palette />
    @endunless
</x-layouts.base>
