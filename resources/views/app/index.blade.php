<x-layouts.app title="Beranda" active="Beranda">
    <x-slot:heading>Assalamualaikum, {{ auth()->user()->firstName() }}</x-slot>
    <x-slot:sub>
        {{ $now->translatedFormat('l, j F Y') }}
        @if ($openSession)
            · {{ $openSession->name }} tutup {{ max(0, (int) ceil($now->diffInDays($openSession->closes_at, false))) }} hari lagi
        @endif
    </x-slot>
    <x-slot:actions>
        <button data-act="export" class="btn btn--secondary" type="button"><x-icon name="download" size="sm" /><span>Ekspor</span></button>
        <a class="btn btn--primary" href="{{ route('app.sessions.create') }}"><x-icon name="plus" size="sm" /><span>Buka PO baru</span></a>
    </x-slot>

    <div @class(['grid keep-2', auth()->user()->role->canSeeRevenue() ? 'grid-4' : 'grid-3'])>
        @owner
            <div class="card stat" data-owner-only>
                <div class="row between">
                    <span class="stat__label">Omzet bulan ini</span>
                    <span class="icon-box icon-box--sm"><x-icon name="chart" size="sm" /></span>
                </div>
                <span class="stat__value" @if ($revenue >= 1_000_000 && $revenue < 1_000_000_000) data-countup="{{ round($revenue / 1_000_000, 1) }}" data-prefix="Rp " data-suffix=" jt" data-decimals="1" @endif>{{ rp_short($revenue) }}</span>
                @if ($revenueChange !== null)
                    <span class="stat__note {{ $revenueChange >= 0 ? 't-success' : 't-danger' }}">{{ $revenueChange >= 0 ? '↗' : '↘' }} {{ abs($revenueChange) }}% dari 1–{{ $now->day }} {{ $previousMonth }}</span>
                @endif
            </div>
        @endowner
        <x-stat label="DP masuk" icon="wallet" tone="success" :note="$depositRate.'% pesanan sudah DP'">{{ rp_short($depositsIn) }}</x-stat>
        <x-stat label="Tagihan jatuh tempo" icon="clock" tone="warning" :note="rp_short($unpaidAmount).' belum dibayar'">{{ $overdueCount }}</x-stat>
        <x-stat label="Mitra aktif" icon="users" tone="success" :note="'+'.$newPartners.' mitra baru minggu ini'">{{ angka($activePartners) }}</x-stat>
    </div>
    <div @class(['layout-aside layout-aside--even' => auth()->user()->role->canSeeRevenue()])>
        @owner
            @php($best = $weeks->firstWhere('active', true))
            <x-panel title="Omzet per minggu" sub="Pesanan dengan DP lunas, 8 minggu terakhir" data-owner-only>
                <x-slot:action>
                    @if ($best)
                        <span class="badge badge--gold">{{ $weeks->last()['active'] ? 'Minggu ini tertinggi' : "Tertinggi {$best['label']}" }}</span>
                    @endif
                </x-slot>
                <div class="chart" role="img" aria-label="Grafik omzet 8 minggu dalam juta rupiah: {{ $weeks->map(fn ($week) => "{$week['label']} {$week['value']}")->implode(', ') }}">
                    @foreach ($weeks as $week)
                        <div @class(['chart__col', 'is-active' => $week['active']])>
                            <span @class(['num xs', 'strong' => $week['active']]) style="color:var(--text)">{{ $week['value'] }}</span>
                            <div class="chart__bar" style="height:calc((100% - 51px) * {{ round($week['height'] / 181, 3) }})"></div>
                            <span>{{ $week['label'] }}</span>
                        </div>
                    @endforeach
                </div>
            </x-panel>
        @endowner
        <x-panel title="PO berjalan" body-class="stack gap-3">
            <x-slot:action><a class="card-link" href="{{ route('app.sessions.index') }}">Lihat semua<x-icon name="chevR" size="sm" /></a></x-slot>
            @foreach ($sessions as $session)
                <a class="card card--flat stack gap-2" style="padding:14px;background:var(--surface-2)" href="{{ route('app.sessions.show', $session) }}">
                    <div class="row between gap-2">
                        <span class="small semibold">{{ $session->name }}</span>
                        <x-badge :tone="$session->status->tone()">{{ $session->status->value }}</x-badge>
                    </div>
                    <x-progress :value="$session->percent" :tone="$session->status === App\Enums\PoSessionStatus::Open ? '' : 'gold'" />
                    <div class="row between xs subtle"><span class="num">{{ angka($session->booked) }} / {{ angka($session->quota) }} pcs</span><span>{{ $session->period() }}</span></div>
                </a>
            @endforeach
        </x-panel>
    </div>
    <div class="layout-aside layout-aside--even">
        <x-panel title="Pesanan terbaru" flush>
            <x-slot:action><a class="card-link" href="{{ route('app.orders.index') }}">Lihat semua<x-icon name="chevR" size="sm" /></a></x-slot>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>No. pesanan</th><th>Mitra</th><th class="t-right">Total</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        @foreach ($latestOrders as $order)
                            <tr>
                                <td><a class="semibold" href="{{ route('app.orders.show', $order) }}">{{ $order->number }}</a></td>
                                <td><x-user-cell :name="$order->partner->name" :sub="$order->partner->level->name" /></td>
                                <td class="t-right num semibold">{{ rp($order->total) }}</td>
                                <td><x-badge :tone="$order->status->tone()">{{ $order->status->value }}</x-badge></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </x-panel>
        <x-panel title="Perlu tindakan" body-class="stack gap-2">
            @foreach ([
                ['info', 'eye', $proofCount.' bukti transfer', 'menunggu konfirmasi', route('app.orders.index', ['status' => 'Cek bukti'])],
                ['warning', 'clock', $overdueCount.' tagihan jatuh tempo', rp_short($overdueAmount).' belum masuk', route('app.invoices.index', ['status' => 'Jatuh tempo'])],
                ['', 'user', $pendingPartners.' mitra baru', 'menunggu persetujuan', route('app.partners.index', ['status' => 'Menunggu'])],
                $lowQuota ? ['danger', 'package', 'Stok kuota hampir habis', "{$lowQuota->name} sisa {$lowQuota->remaining()} pcs", route('app.products.index', ['q' => $lowQuota->name])] : null,
            ] as $task)
                @continue(! $task)
                <a class="row gap-3 hover-muted" style="padding:10px;border-radius:12px" href="{{ $task[4] }}">
                    <span @class(['icon-box', "icon-box--{$task[0]}" => $task[0], 'icon-box--sm icon-box--round'])><x-icon :name="$task[1]" size="sm" /></span>
                    <div class="grow">
                        <div class="small semibold">{{ $task[2] }}</div>
                        <div class="xs subtle">{{ $task[3] }}</div>
                    </div>
                    <x-icon name="chevR" size="sm" />
                </a>
            @endforeach
        </x-panel>
    </div>
</x-layouts.app>
