@php
    $trend = fn (?int $change, string $suffix = '') => $change === null ? 'belum ada pembanding' : ($change >= 0 ? '↗ ' : '↘ ').abs($change)."%{$suffix}";
    $difference = fn (int $now, int $before, string $unit) => ($now >= $before ? '↗ ' : '↘ ').angka(abs($now - $before))." {$unit}";
    $tone = fn (int|null $change) => ($change ?? 0) >= 0 ? 'success' : 'danger';
@endphp
<x-layouts.app title="Laporan" active="Laporan">
    <x-slot:heading>Laporan</x-slot>
    <x-slot:sub>Penjualan per periode, produk, dan mitra.</x-slot>
    <x-slot:actions>
        <div class="segmented" role="tablist" data-tabs>
            @foreach ($periods as $key => $label)
                <button role="tab" type="button" aria-selected="{{ (string) $key === $period ? 'true' : 'false' }}" data-param="periode" data-value="{{ $key }}">{{ $label }}</button>
            @endforeach
        </div>
        <button data-act="export" class="btn btn--secondary" type="button"><x-icon name="download" size="sm" /><span>Ekspor</span></button>
    </x-slot>

    <div class="grid grid-4 keep-2" data-part="list-stats">
        <x-stat label="Omzet" icon="chart" :tone="$tone($revenueChange)" :note="$trend($revenueChange, ' vs periode lalu')">{{ rp_short($current['revenue']) }}</x-stat>
        <x-stat label="Pesanan" icon="cart" :tone="$tone($current['orders'] - $previous['orders'])" :note="$difference($current['orders'], $previous['orders'], 'pesanan')">{{ angka($current['orders']) }}</x-stat>
        <x-stat label="Rata-rata pesanan" icon="wallet" :tone="$tone($averageChange)" :note="$trend($averageChange)">{{ rp_short($average) }}</x-stat>
        <x-stat label="Mitra aktif" icon="users" :tone="$tone($current['partners'] - $previous['partners'])" :note="$difference($current['partners'], $previous['partners'], 'mitra')">{{ angka($current['partners']) }}</x-stat>
    </div>
    <div class="grid grid-2" data-part="list">
        <x-panel title="Produk terlaris" body-class="stack gap-4">
            @forelse ($topProducts as $row)
                <div class="stack gap-2">
                    <div class="row between small">
                        <span class="row gap-2">
                            <img class="thumb" style="width:32px;height:32px" src="{{ $row['product']->imageUrl() }}" alt="{{ $row['product']->name }}" loading="lazy" width="400" height="400">
                            <span class="semibold">{{ $row['product']->name }}</span>
                        </span>
                        <span class="num semibold">{{ angka($row['qty']) }} pcs</span>
                    </div>
                    <x-progress :value="$row['percent']" />
                </div>
            @empty
                <p class="small muted">Belum ada penjualan di periode ini.</p>
            @endforelse
        </x-panel>
        <x-panel title="Mitra teratas" flush>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>#</th><th>Mitra</th><th class="t-right">Belanja</th></tr>
                    </thead>
                    <tbody>
                        @forelse ($topPartners as $partner)
                            <tr>
                                <td class="subtle">{{ $loop->iteration }}</td>
                                <td><x-user-cell :name="$partner->name" :sub="$partner->level->name" /></td>
                                <td class="t-right num semibold">{{ rp($partner->spending) }}</td>
                            </tr>
                        @empty
                            <x-empty-row :cols="3">Belum ada penjualan di periode ini.</x-empty-row>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </x-panel>
    </div>
</x-layouts.app>
