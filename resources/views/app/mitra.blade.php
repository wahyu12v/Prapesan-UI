@php($pendingActive = request('status') === 'Menunggu')
<x-layouts.app title="Mitra" active="Mitra">
    <x-slot:heading>Mitra</x-slot>
    <x-slot:sub>{{ angka($total) }} mitra aktif · {{ $pending }} menunggu persetujuan</x-slot>
    <x-slot:actions>
        <button data-act="export-list" data-url="{{ route('app.partners.export') }}" class="btn btn--secondary" type="button"><x-icon name="download" size="sm" /><span>Ekspor</span></button>
        <button class="btn btn--primary" type="button" data-open="m-undang"><x-icon name="send" size="sm" /><span>Undang mitra</span></button>
    </x-slot>
    <x-slot:modals>
        <dialog class="modal" id="m-undang" aria-labelledby="m-undang-title">
            <div class="modal__head">
                <span class="icon-box icon-box--accent"><x-icon name="send" /></span>
                <div class="stack gap-1">
                    <h2 class="modal__title" id="m-undang-title">Undang mitra</h2>
                    <p class="small muted">Kirim undangan lewat WhatsApp atau bagikan link.</p>
                </div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <div class="field">
                    <label class="label" for="undang-wa">Nomor WhatsApp</label>
                    <div class="input-group">
                        <span class="input-group__addon">+62</span>
                        <input class="input" id="undang-wa" type="tel" placeholder="857 1234 9988">
                    </div>
                    <span class="hint">WhatsApp terbuka dengan pesan undangan siap kirim.</span>
                </div>
                <div class="row between gap-3 card card--flat" style="padding:10px 14px">
                    <span class="row gap-2 small truncate"><x-icon name="link" size="sm" />{{ route('toko.join') }}</span>
                    <button class="small semibold row gap-1" data-copy="{{ route('toko.join') }}"><x-icon name="copy" size="sm" />Salin</button>
                </div>
            </div>
            <div class="modal__foot">
                <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                <button class="btn btn--primary" type="button" data-act="partner-invite" data-store="{{ $store->name ?? 'Nurra Label' }}" data-link="{{ route('toko.join') }}"><x-icon name="chat" size="sm" /><span>Kirim undangan</span></button>
            </div>
        </dialog>
    </x-slot>

    <section class="card">
        <div class="toolbar">
            <x-search-field placeholder="Cari nama, kota, atau WA…" />
            <div class="chips chips--scroll" data-chip-group="single">
                @foreach (['', ...$levels] as $level)
                    @php($active = ! $pendingActive && (string) request('level') === (string) $level)
                    <button @class(['chip', 'is-active' => $active]) type="button" aria-pressed="{{ $active ? 'true' : 'false' }}" data-param="level" data-value="{{ $level }}" data-clear="status">{{ $level ?: 'Semua' }}</button>
                @endforeach
                <button @class(['chip', 'is-active' => $pendingActive]) type="button" aria-pressed="{{ $pendingActive ? 'true' : 'false' }}" data-param="status" data-value="Menunggu" data-clear="level">Menunggu</button>
            </div>
        </div>
        <div data-part="list">
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>Mitra</th><th>Level</th><th class="t-right">Pesanan</th><th class="t-right">Total belanja</th><th>Status</th><th></th></tr>
                    </thead>
                    <tbody>
                        @forelse ($partners as $partner)
                            <tr>
                                <td><x-user-cell :name="$partner->name" :sub="$partner->city" :avatar-class="$partner->level->name === 'Distributor' ? 'avatar--accent' : ''" /></td>
                                <td><span class="{{ $partner->level->badgeClass() }}">{{ $partner->level->name }}</span></td>
                                <td class="t-right num">{{ $partner->orders_count }}</td>
                                <td class="t-right num semibold">{{ $partner->spending ? rp($partner->spending) : '—' }}</td>
                                <td><x-badge :tone="$partner->status === App\Enums\PartnerStatus::Active ? 'success' : 'warning'">{{ $partner->status->value }}</x-badge></td>
                                <td>
                                    @if ($partner->status === App\Enums\PartnerStatus::Pending)
                                        <span class="row gap-2">
                                            <button data-act="partner-status" data-url="{{ route('app.partners.status', $partner) }}" data-status="Ditolak" data-previous="Menunggu" class="btn btn--secondary btn--sm" type="button"><span>Tolak</span></button>
                                            <button data-act="partner-status" data-url="{{ route('app.partners.status', $partner) }}" data-status="Aktif" class="btn btn--primary btn--sm" type="button"><span>Setujui</span></button>
                                        </span>
                                    @else
                                        <a class="icon-btn" style="width:32px;height:32px;border:0" aria-label="Lihat detail {{ $partner->name }}" href="{{ route('app.partners.show', $partner) }}"><x-icon name="chevR" size="sm" /></a>
                                    @endif
                                </td>
                            </tr>
                        @empty
                            <x-empty-row :cols="6" />
                        @endforelse
                    </tbody>
                </table>
            </div>
            <x-pager :paginator="$partners" />
        </div>
    </section>
</x-layouts.app>
