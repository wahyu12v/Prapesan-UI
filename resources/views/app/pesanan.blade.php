@php
    $statuses = array_column(App\Enums\OrderStatus::cases(), 'value');
    $chosen = array_filter(explode(',', (string) request('statuses')));
    $sessionNames = $sessions->pluck('short_name', 'code');
@endphp
<x-layouts.app title="Pesanan" active="Pesanan">
    <x-slot:heading>Pesanan</x-slot>
    <x-slot:sub>Semua pesanan dari mitra, dengan status pembayaran terbaru.</x-slot>
    <x-slot:actions>
        <button data-act="export-list" data-url="{{ route('app.orders.export') }}" class="btn btn--secondary" type="button"><x-icon name="download" size="sm" /><span>Ekspor</span></button>
        <button data-act="order-new" data-url="{{ route('app.orders.store') }}" class="btn btn--primary" type="button"><x-icon name="plus" size="sm" /><span>Pesanan manual</span></button>
    </x-slot>
    <x-slot:modals>
        <script type="application/json" id="data-mitra">@json($partnerNames)</script>
        <script type="application/json" id="data-produk">@json($productNames)</script>
    </x-slot>

    <section class="card">
        <div class="tabs" role="tablist" data-tabs>
            @foreach (['', ...$statuses] as $index => $status)
                @php($selected = (string) request('status') === $status)
                <button class="tab" role="tab" aria-controls="ps-panel" aria-selected="{{ $selected ? 'true' : 'false' }}" @unless ($selected) tabindex="-1" @endunless data-param="status" data-value="{{ $status }}">
                    {{ $status ?: 'Semua' }}
                    <span class="count" data-part="list-count-{{ $index }}">{{ angka($status ? $counts[$status] ?? 0 : $counts->sum()) }}</span>
                </button>
            @endforeach
        </div>
        <div class="toolbar">
            <x-search-field placeholder="Cari no. pesanan atau mitra…" />
            <button data-act="session-menu" data-options="{{ $sessionNames->toJson() }}" class="btn btn--secondary btn--sm" type="button">
                <span>Sesi: {{ $sessionNames[request('sesi')] ?? 'Semua' }}</span>
                <x-icon name="chevD" size="sm" />
            </button>
            <button data-act="filter" data-options="{{ json_encode($statuses) }}" @class(['btn btn--secondary btn--sm', 'is-active' => $chosen]) type="button"><x-icon name="filter" size="sm" /><span>Filter{{ $chosen ? ' · '.count($chosen) : '' }}</span></button>
        </div>
        <div id="ps-panel" role="tabpanel" data-part="list">
            <div class="row gap-3 wrap" id="bulk" style="padding:10px 16px;background:var(--c-blue-50);border-bottom:1px solid var(--border)" hidden>
                <span class="small semibold"><span data-selected-count>0</span> pesanan dipilih</span>
                <button class="btn btn--secondary btn--sm" type="button" data-toast='{"title":"Pengingat terkirim","desc":"Simulasi, WhatsApp belum tersambung","tone":"light"}'><x-icon name="chat" size="sm" /><span>Kirim pengingat</span></button>
                <button data-act="print-labels" class="btn btn--secondary btn--sm" type="button"><x-icon name="printer" size="sm" /><span>Cetak label</span></button>
            </div>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr>
                            <th style="width:40px"><label class="check"><input type="checkbox" data-select-all="#bulk" aria-label="Pilih semua"></label></th>
                            <th>No. pesanan</th>
                            <th>Mitra</th>
                            <th class="t-right">Qty</th>
                            <th class="t-right">Total</th>
                            <th>Status</th>
                            <th>Tanggal</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse ($orders as $order)
                            <tr data-address="{{ $order->partner->address }}, {{ $order->partner->city }} {{ $order->partner->postal_code }}" data-phone="{{ $order->partner->phone }}" data-courier="{{ $order->courier }}">
                                <td><label class="check"><input type="checkbox" aria-label="Pilih {{ $order->number }}"></label></td>
                                <td><a class="semibold" href="{{ route('app.orders.show', $order) }}">{{ $order->number }}</a></td>
                                <td><x-user-cell :name="$order->partner->name" :sub="$order->partner->level->name" /></td>
                                <td class="t-right num">{{ $order->qty }}</td>
                                <td class="t-right num semibold">{{ rp($order->total) }}</td>
                                <td><x-badge :tone="$order->status->tone()">{{ $order->status->value }}</x-badge></td>
                                <td class="muted small">{{ $order->ordered_at->translatedFormat('j M, H.i') }}</td>
                                <td><a class="icon-btn" style="width:32px;height:32px;border:0" aria-label="Lihat detail {{ $order->number }}" href="{{ route('app.orders.show', $order) }}"><x-icon name="chevR" size="sm" /></a></td>
                            </tr>
                        @empty
                            <x-empty-row :cols="8" />
                        @endforelse
                    </tbody>
                </table>
            </div>
            <x-pager :paginator="$orders" />
        </div>
    </section>
</x-layouts.app>
