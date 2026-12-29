<x-layouts.app title="Level harga" active="Level harga">
    <x-slot:heading>Level harga</x-slot>
    <x-slot:sub>Atur harga untuk tiap level mitra. Berlaku ke semua produk kecuali yang punya harga khusus.</x-slot>
    <x-slot:actions>
        <button data-act="level-add" data-url="{{ route('app.levels.store') }}" class="btn btn--primary" type="button"><x-icon name="plus" size="sm" /><span>Tambah level</span></button>
    </x-slot>

    <div class="layout-aside">
        <x-panel title="Aturan level" sub="Urut dari harga termurah" flush>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>Level</th><th>Potongan dari eceran</th><th>Syarat</th><th class="t-right">Mitra</th><th></th></tr>
                    </thead>
                    <tbody>
                        @foreach ($levels as $level)
                            <tr>
                                <td><span class="row gap-3"><span @class(['icon-box', 'icon-box--accent' => $loop->index < 2, 'icon-box--sm'])><x-icon :name="$loop->index < 2 ? 'star' : 'user'" size="sm" /></span><span class="semibold">{{ $level->name }}</span></span></td>
                                <td class="num">{{ $level->discount ? '− '.rp($level->discount) : 'Harga eceran' }}</td>
                                <td class="muted">{{ $level->min_qty ? "min. {$level->min_qty} pcs / PO" : 'tanpa minimal' }}</td>
                                <td class="t-right num">{{ angka($level->partners_count) }}</td>
                                <td><button data-act="level-edit" data-url="{{ route('app.levels.update', $level) }}" data-name="{{ $level->name }}" data-discount="{{ $level->discount }}" data-min="{{ $level->min_qty }}" class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Edit {{ $level->name }}"><x-icon name="edit" size="sm" /></button></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </x-panel>
        @if ($sample)
            <x-panel title="Pratinjau harga" :sub="$sample->name.' · ukuran '.($sample->sizes[1] ?? $sample->sizes[0])" body-class="stack gap-3">
                @foreach ($levels->reverse() as $level)
                    <div class="row between card card--flat" style="padding:12px 14px{{ $level->name === 'Reseller' ? ';background:var(--c-blue-50);border-color:#B7D0FF' : '' }}">
                        <span class="small semibold">{{ $level->discount ? $level->name : 'Eceran' }}</span>
                        <span class="price num">{{ rp($sample->priceFor($level)) }}</span>
                    </div>
                @endforeach
                <div class="alert alert--note">
                    <x-icon name="tag" size="sm" />
                    <span>Diskon jumlah: beli ≥ 12 pcs, potong Rp 5.000/pcs untuk semua level.</span>
                </div>
            </x-panel>
        @endif
    </div>
</x-layouts.app>
