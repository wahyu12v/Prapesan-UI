<x-layouts.app title="Langganan" active="Langganan">
    <x-slot:heading>Langganan</x-slot>
    <x-slot:sub>Paket, pemakaian bulan ini, dan tagihan Prapesan.</x-slot>

    <div class="layout-aside">
        <div class="stack gap-6">
            <section class="card card--dark on-dark">
                <div class="card__body stack gap-5" style="padding:28px">
                    <div class="row between wrap gap-3">
                        <div>
                            <span class="eyebrow" style="color:var(--accent)">Paket aktif</span>
                            <h2 class="h1">Usaha</h2>
                        </div>
                        <span class="badge badge--gold">{{ $store->plan_period ? 'Aktif · '.Str::lower($store->plan_period) : 'Uji coba · 9 hari lagi' }}</span>
                    </div>
                    <div class="grid grid-3" style="gap:16px">
                        @foreach (['Biaya tetap' => rp($baseFee), 'Omzet bulan ini' => rp_short($revenue), 'Estimasi tagihan' => rp($bill)] as $label => $value)
                            <div>
                                <div class="xs subtle">{{ $label }}</div>
                                <div class="h3 num">{{ $value }}</div>
                            </div>
                        @endforeach
                    </div>
                    <div class="stack gap-2">
                        <x-progress :value="$bill / $maxFee * 100" tone="gold" aria-label="Pemakaian batas atas" />
                        <span class="xs subtle">{{ angka($baseFee) }} + 0,3% × {{ rp_short($revenue) }} = {{ rp($usage) }}{{ $usage > $maxFee ? ' → kena batas atas '.rp($maxFee) : '' }}</span>
                    </div>
                    <div class="row wrap gap-3">
                        @if ($store->plan_period)
                            <span class="badge badge--success">Dibayar via {{ $store->plan_method }}</span>
                        @else
                            <button data-act="plan-activate" data-url="{{ route('app.subscription.activate') }}" class="btn btn--primary" type="button"><span>Aktifkan paket Usaha</span></button>
                        @endif
                        <a class="btn btn--secondary" href="{{ route('harga') }}"><span>Bandingkan paket</span></a>
                    </div>
                </div>
            </section>
            <x-panel title="Riwayat tagihan" flush>
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr><th>Periode</th><th class="t-right">Nominal</th><th>Status</th><th></th></tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{{ $now->translatedFormat('F Y') }}</td>
                                <td class="t-right num">{{ rp(match ($store->plan_period) { 'Tahunan' => $baseFee * 10, 'Bulanan' => $baseFee, default => 0 }) }}</td>
                                <td><x-badge :tone="$store->plan_period ? 'success' : 'gold'">{{ $store->plan_period ? 'Lunas' : 'Uji coba' }}</x-badge></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </x-panel>
        </div>
        <x-panel title="Metode bayar langganan" body-class="stack gap-3">
            @if ($store->billing_method)
                <div class="row between card card--flat" style="padding:12px 14px">
                    <span class="stack"><span class="semibold small">{{ $store->billing_method }}</span><span class="xs subtle">Otomatis ditagih setiap tanggal 1</span></span>
                    <span class="badge badge--success">Utama</span>
                </div>
            @else
                <p class="small muted">Belum ada metode tersimpan. Tagihan dikirim via email &amp; WhatsApp setiap tanggal 1.</p>
            @endif
            <button data-act="pay-method" data-url="{{ route('app.subscription.method') }}" class="btn btn--secondary btn--block" type="button"><x-icon name="plus" size="sm" /><span>{{ $store->billing_method ? 'Ganti metode' : 'Tambah metode' }}</span></button>
        </x-panel>
    </div>
</x-layouts.app>
