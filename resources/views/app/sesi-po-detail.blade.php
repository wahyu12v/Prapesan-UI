@php
    use App\Enums\PoSessionStatus;
    $link = "{$store->domain()}/po/{$session->code}";
    $isClosed = $session->status === PoSessionStatus::Closed;
    $daysLeft = max(0, (int) ceil($now->diffInDays($session->closes_at, false)));
@endphp
<x-layouts.app :title="$session->name" active="Sesi PO">
    <x-slot:crumbs><a href="{{ route('app.sessions.index') }}">Sesi PO</a><x-icon name="chevR" size="sm" /><span aria-current="page">{{ $session->short_name }}</span></x-slot>
    <x-slot:heading>{{ $session->name }}</x-slot>
    <x-slot:badge><x-badge :tone="$session->status->tone()">{{ $session->status->value }}</x-badge></x-slot>
    <x-slot:sub>{{ $session->period(true) }} · DP {{ $session->deposit_percent }}%, pelunasan H-{{ $session->settlement_days }} sebelum ready {{ $session->ready_at->translatedFormat('j M') }}</x-slot>
    <x-slot:actions>
        <button class="btn btn--secondary" type="button" data-copy="https://{{ $link }}"><x-icon name="copy" size="sm" /><span>Salin link</span></button>
        <button class="btn btn--secondary" type="button" @if ($isClosed) disabled @else data-open="m-tutup-po" @endif><x-icon name="lock" size="sm" /><span>{{ $isClosed ? 'PO ditutup' : 'Tutup PO' }}</span></button>
        <a class="btn btn--primary" href="{{ route('app.sessions.edit', $session) }}"><x-icon name="edit" size="sm" /><span>Edit sesi</span></a>
    </x-slot>
    <x-slot:modals>
        <script type="application/json" id="data-produk">@json($options)</script>
        <dialog class="modal" id="m-tutup-po" aria-labelledby="m-tutup-po-title">
            <div class="modal__head">
                <span class="icon-box icon-box--warning"><x-icon name="alert" /></span>
                <div class="stack gap-1"><h2 class="modal__title" id="m-tutup-po-title">Tutup {{ $session->name }} sekarang?</h2></div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <p class="small muted">PO dijadwalkan tutup {{ $session->closes_at->translatedFormat('j M H.i') }}. Menutup lebih awal akan:</p>
                <ul class="feature-list">
                    <li><x-icon name="chevR" size="sm" /><span>Menghentikan pesanan baru dari {{ $session->buyers }} mitra</span></li>
                    <li><x-icon name="chevR" size="sm" /><span>Membatalkan {{ $awaiting }} pesanan yang belum bayar DP</span></li>
                    <li><x-icon name="chevR" size="sm" /><span>Mengunci rekap produksi dari pesanan sah</span></li>
                </ul>
            </div>
            <div class="modal__foot">
                <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                <button data-act="session-close" data-url="{{ route('app.sessions.close', $session) }}" class="btn btn--primary" type="button" data-close><span>Ya, tutup PO sekarang</span></button>
            </div>
        </dialog>
    </x-slot>

    <div @class(['grid keep-2', auth()->user()->role->canSeeRevenue() ? 'grid-4' : 'grid-3'])>
        <x-stat label="Terpesan" icon="package" :note="'dari kuota '.angka($session->quota)">{{ angka($session->booked) }} pcs</x-stat>
        @owner
            <x-stat label="Omzet" icon="chart" tone="success" :note="'DP masuk '.rp_short($depositsIn)" data-owner-only>{{ rp_short($session->revenue) }}</x-stat>
        @endowner
        <x-stat label="Mitra memesan" icon="users" tone="warning" :note="$awaiting.' belum bayar DP'">{{ $session->buyers }}</x-stat>
        <x-stat :label="$isClosed ? 'Ditutup' : 'Tutup dalam'" icon="clock" :note="$session->closes_at->translatedFormat('l j M, H.i')">{{ $isClosed ? 'Selesai' : "{$daysLeft} hari" }}</x-stat>
    </div>
    <div class="layout-aside">
        <x-panel title="Produk & kuota" flush>
            <x-slot:action><button data-act="session-add-product" data-url="{{ route('app.sessions.products.store', $session) }}" class="btn btn--secondary btn--sm" type="button"><x-icon name="plus" size="sm" /><span>Tambah produk</span></button></x-slot>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Produk</th>
                            <th>Kuota</th>
                            <th style="width:30%">Progres</th>
                            @owner
                                <th class="t-right" data-owner-only>Omzet</th>
                            @endowner
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($products as $product)
                            @php
                                $booked = (int) ($sold[$product->id]->qty ?? 0);
                                $quota = $product->pivot->quota;
                                $percent = $quota ? min(100, $booked / $quota * 100) : 0;
                            @endphp
                            <tr @class(['is-paused' => $product->pivot->is_paused])>
                                <td><x-product-cell :$product :sub="$product->variant_label" /></td>
                                <td class="num">{{ $booked }} / {{ $quota }}</td>
                                <td><x-progress :value="$percent" :tone="$percent >= 90 ? 'gold' : ''" /></td>
                                @owner
                                    <td class="t-right num semibold" data-owner-only>{{ rp_short($sold[$product->id]->revenue ?? 0) }}</td>
                                @endowner
                                <td><button data-act="session-row" data-url="{{ route('app.sessions.products.update', [$session, $product]) }}" data-name="{{ $product->name }}" data-booked="{{ $booked }}" data-quota="{{ $quota }}" data-paused="{{ $product->pivot->is_paused ? '1' : '' }}" class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Opsi {{ $product->name }}"><x-icon name="more" size="sm" /></button></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </x-panel>
        <div class="stack gap-6">
            <x-panel title="Skema pembayaran" body-class="stack gap-3">
                <x-kv label="DP">{{ $session->deposit_percent }}% saat checkout</x-kv>
                <x-kv label="Batas bayar DP">{{ $session->deposit_hours }} jam</x-kv>
                <x-kv label="Pelunasan">H-{{ $session->settlement_days }} sebelum ready</x-kv>
                <x-kv label="Metode">VA, QRIS, transfer</x-kv>
            </x-panel>
            <x-panel title="Link PO untuk mitra" body-class="stack gap-3">
                <div class="row gap-2 card card--flat" style="padding:10px 12px;background:var(--surface-2)">
                    <x-icon name="link" size="sm" />
                    <span class="small truncate grow">{{ $link }}</span>
                </div>
                <button data-act="wa" data-phone="{{ '' }}" data-text="{{ $session->name }} {{ $store->name }} sudah dibuka! Pesan di sini ya Kak: https://{{ $link }}" class="btn btn--secondary btn--block" type="button"><x-icon name="chat" size="sm" /><span>Bagikan ke WhatsApp</span></button>
            </x-panel>
        </div>
    </div>
</x-layouts.app>
