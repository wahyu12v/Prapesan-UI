@php
    $isNew = ! $session->exists;
    $totalQuota = $products->sum(fn ($product) => $product->pivot->quota ?? 100);
    $estimate = $products->sum(fn ($product) => ($product->pivot->quota ?? 100) * $product->price);
    $days = (int) $session->opens_at->copy()->startOfDay()->diffInDays($session->closes_at->copy()->startOfDay()) + 1;
@endphp
<x-layouts.app :title="$isNew ? 'Buat sesi PO' : 'Edit '.$session->name" active="Sesi PO">
    <x-slot:crumbs><a href="{{ route('app.sessions.index') }}">Sesi PO</a><x-icon name="chevR" size="sm" /><span aria-current="page">{{ $isNew ? 'Buat baru' : 'Edit' }}</span></x-slot>
    <x-slot:heading>{{ $isNew ? 'Buat sesi PO' : 'Edit '.$session->name }}</x-slot>
    <x-slot:sub>Atur jadwal, produk, kuota, dan skema bayar.{{ $isNew ? ' Bisa disimpan sebagai draf.' : '' }}</x-slot>
    <x-slot:actions>
        @if ($isNew)
            <button class="btn btn--secondary" type="button" data-act="session-save" data-status="Draf"><span>Simpan draf</span></button>
            <button class="btn btn--primary" type="button" data-act="session-save" data-status="Dijadwalkan"><x-icon name="calendar" size="sm" /><span>Jadwalkan PO</span></button>
        @else
            <button class="btn btn--primary" type="button" data-act="session-save" data-status="{{ $session->status->value }}"><span>Simpan perubahan</span></button>
        @endif
    </x-slot>
    <x-slot:modals>
        <script type="application/json" id="data-produk">@json($options)</script>
        <template id="row-produk">@include('app.partials.session-product-row', ['product' => null, 'quota' => 100])</template>
    </x-slot>

    <div class="layout-aside">
        <div class="stack gap-6" data-session-form data-method="{{ $isNew ? 'POST' : 'PUT' }}" data-url="{{ $isNew ? route('app.sessions.store') : route('app.sessions.update', $session) }}">
            <x-panel title="1. Info sesi" body-class="stack gap-4">
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="s-name">Nama sesi</label>
                        <input class="input" id="s-name" type="text" name="name" value="{{ $session->name }}" placeholder="Contoh: Koleksi Syawal" maxlength="80">
                    </div>
                    <div class="field">
                        <label class="label" for="s-code">Kode link</label>
                        <div class="input-group">
                            <span class="input-group__addon">/po/</span>
                            <input class="input" id="s-code" type="text" name="code" value="{{ $session->code }}" placeholder="syawal" maxlength="40">
                        </div>
                    </div>
                </div>
                <div class="grid grid-3" style="gap:16px">
                    <div class="field">
                        <label class="label" for="s-opens">Buka</label>
                        <input class="input" id="s-opens" type="datetime-local" name="opens_at" value="{{ $session->opens_at->format('Y-m-d\TH:i') }}">
                    </div>
                    <div class="field">
                        <label class="label" for="s-closes">Tutup otomatis</label>
                        <input class="input" id="s-closes" type="datetime-local" name="closes_at" value="{{ $session->closes_at->format('Y-m-d\TH:i') }}">
                    </div>
                    <div class="field">
                        <label class="label" for="s-ready">Estimasi ready</label>
                        <input class="input" id="s-ready" type="date" name="ready_at" value="{{ $session->ready_at->toDateString() }}">
                    </div>
                </div>
            </x-panel>
            <x-panel title="2. Produk & kuota" flush>
                <x-slot:action><button data-act="session-pick" class="btn btn--secondary btn--sm" type="button"><x-icon name="plus" size="sm" /><span>Pilih produk</span></button></x-slot>
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr><th>Produk</th><th style="width:150px">Kuota</th><th>Level yang bisa pesan</th><th></th></tr>
                        </thead>
                        <tbody data-session-products>
                            @foreach ($products as $product)
                                @include('app.partials.session-product-row', ['product' => $product, 'quota' => $product->pivot->quota ?? 100])
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </x-panel>
            <x-panel title="3. Skema pembayaran" body-class="stack gap-4">
                <div class="grid grid-3" style="gap:12px">
                    <label class="option-card" style="position:relative">
                        <input type="radio" name="skema" value="50" @checked($session->deposit_percent < 100)>
                        <span class="semibold">DP + pelunasan</span>
                        <span class="xs muted">DP saat checkout, sisanya sebelum ready</span>
                    </label>
                    <label class="option-card" style="position:relative">
                        <input type="radio" name="skema" value="100" @checked($session->deposit_percent === 100)>
                        <span class="semibold">Bayar penuh</span>
                        <span class="xs muted">Lunas saat checkout</span>
                    </label>
                    <label class="option-card" style="position:relative;opacity:.55">
                        <input type="radio" name="skema" disabled>
                        <span class="semibold">Cicilan 3×</span>
                        <span class="xs muted">Belum tersedia</span>
                    </label>
                </div>
                <div class="grid grid-3" style="gap:16px">
                    @foreach ([['deposit_percent', 'Besar DP', '%'], ['deposit_hours', 'Batas bayar DP', 'jam'], ['settlement_days', 'Pelunasan', 'hari sebelum ready']] as [$name, $label, $unit])
                        <div class="field">
                            <label class="label" for="s-{{ $name }}">{{ $label }}</label>
                            <div class="input-group">
                                <input class="input" id="s-{{ $name }}" type="text" inputmode="numeric" name="{{ $name }}" value="{{ $session->$name }}">
                                <span class="input-group__addon">{{ $unit }}</span>
                            </div>
                        </div>
                    @endforeach
                </div>
            </x-panel>
        </div>
        <div class="stack gap-4" style="position:sticky;top:88px">
            <x-panel title="Ringkasan" class="card--raised" body-class="stack gap-3" data-session-summary>
                <x-kv label="Periode"><span data-sum="period">{{ $session->period() }} ({{ $days }} hari)</span></x-kv>
                <x-kv label="Produk"><span data-sum="products">{{ $products->count() }} produk · {{ angka($totalQuota) }} pcs</span></x-kv>
                @owner
                    <x-kv label="Estimasi omzet" data-owner-only><span data-sum="revenue">{{ rp_short($estimate * 0.8) }} – {{ rp_short($estimate) }}</span></x-kv>
                @endowner
                <x-kv label="Mitra aktif">{{ angka($partnerCount) }} mitra</x-kv>
                <hr class="divider">
                <span class="small semibold">Pratinjau link</span>
                <div class="row gap-2 card card--flat" style="padding:10px 12px;background:var(--surface-2)">
                    <x-icon name="link" size="sm" />
                    <span class="small truncate">{{ $store->domain() }}/po/<span data-sum="code">{{ $session->code ?: 'kode-link' }}</span></span>
                </div>
            </x-panel>
            <div class="alert">
                <x-icon name="info" size="sm" />
                <span>PO dibuka otomatis sesuai jadwal. Kamu bisa menutupnya lebih awal kapan saja.</span>
            </div>
        </div>
    </div>
</x-layouts.app>
