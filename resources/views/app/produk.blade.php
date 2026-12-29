<x-layouts.app title="Produk" active="Produk">
    <x-slot:heading>
        Produk
    </x-slot>
    <x-slot:sub>
        {{ angka($total) }} produk · {{ angka($variants) }} varian
    </x-slot>
    <x-slot:actions>
        <button class="btn btn--secondary" type="button" data-open="m-import"><x-icon name="upload" size="sm" /><span>Import Excel</span></button><a class="btn btn--primary" href="{{ route('app.products.create') }}"><x-icon name="plus" size="sm" /><span>Tambah produk</span></a>
    </x-slot>
    <x-slot:modals>
        <dialog class="modal modal--lg" id="m-import" aria-labelledby="m-import-title">
            <div class="modal__head">
                <span class="icon-box icon-box--success"><x-icon name="sheet" /></span>
                <div class="stack gap-1">
                    <h2 class="modal__title" id="m-import-title">Import produk dari Excel</h2>
                    <p class="small muted">produk-koleksi-lebaran.xlsx · 24 baris dibaca</p>
                </div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <div class="row wrap gap-2">
                    <span class="badge badge--success">22 siap diimpor</span>
                    <span class="badge badge--danger">2 perlu diperbaiki</span>
                    <span class="badge">186 varian</span>
                </div>
                <div class="card card--flat table-wrap">
                    <table class="table table--compact">
                        <thead>
                            <tr>
                                <th>Baris</th>
                                <th>Produk</th>
                                <th class="t-right">Harga Reseller</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="subtle">2</td>
                                <td class="semibold">Gamis Alesha</td>
                                <td class="t-right num">Rp 215.000</td>
                                <td><span class="row gap-1 xs semibold t-success"><x-icon name="check" size="sm" />Siap</span></td>
                            </tr>
                            <tr>
                                <td class="subtle">3</td>
                                <td class="semibold">Khimar Syar'i Nadia</td>
                                <td class="t-right num">Rp 105.000</td>
                                <td><span class="row gap-1 xs semibold t-success"><x-icon name="check" size="sm" />Siap</span></td>
                            </tr>
                            <tr style="background:var(--danger-soft)">
                                <td class="subtle">7</td>
                                <td class="semibold">Set Zahwa</td>
                                <td class="t-right num">—</td>
                                <td><span class="row gap-1 xs semibold t-danger"><x-icon name="alert" size="sm" />Harga Reseller kosong</span></td>
                            </tr>
                            <tr style="background:var(--danger-soft)">
                                <td class="subtle">15</td>
                                <td class="semibold">Gamis Kaila</td>
                                <td class="t-right num">Rp 22.900</td>
                                <td><span class="row gap-1 xs semibold t-danger"><x-icon name="alert" size="sm" />Di bawah harga Agen</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="alert alert--note">
                    <x-icon name="info" size="sm" />
                    <span>Baris bermasalah dilewati. Perbaiki di Excel lalu import ulang, atau edit manual setelahnya.</span>
                </div>
            </div>
            <div class="modal__foot">
                <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                <button class="btn btn--primary" type="button" data-close data-toast='{"title":"Import belum aktif","desc":"Dialog ini masih contoh tampilan","tone":"light"}'>
                    <span>Import 22 produk</span>
                </button>
            </div>
        </dialog>
        <dialog class="modal modal--sm" id="m-hapus" aria-labelledby="m-hapus-title">
            <div class="modal__head">
                <div class="grow"></div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <div class="stack gap-3" style="align-items:center;text-align:center;padding-top:8px">
                    <span class="icon-box icon-box--danger icon-box--lg icon-box--round"><x-icon name="trash" /></span>
                    <h2 class="modal__title" id="m-hapus-title">Hapus produk?</h2>
                    <p class="small muted" id="m-hapus-info"></p>
                </div>
            </div>
            <div class="modal__foot">
                <button data-act="product-archive" class="btn btn--secondary" type="button" data-close><span>Arsipkan saja</span></button>
                <button data-act="product-delete" class="btn btn--danger" type="button" data-close><span>Hapus produk</span></button>
            </div>
        </dialog>
        <x-special-price-dialog />
    </x-slot>

    <section class="card">
        <div class="toolbar">
            <x-search-field placeholder="Cari produk…" />
            <x-param-chips param="kategori" :options="App\Models\Product::CATEGORIES" />
            <span class="grow"></span>
            <button data-act="filter" data-options="{{ json_encode(array_column(App\Enums\ProductStatus::cases(), 'value')) }}" class="btn btn--secondary btn--sm" type="button"><x-icon name="filter" size="sm" /><span>Filter</span></button>
        </div>
        <div data-part="list">
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>Produk</th><th>Kategori</th><th class="t-right">Eceran</th><th class="t-right">Reseller</th><th>Kuota terpakai</th><th>Status</th><th></th></tr>
                    </thead>
                    <tbody>
                        @forelse ($products as $product)
                            @php
                                $edit = route('app.products.edit', $product);
                                $archived = $product->status === App\Enums\ProductStatus::Archived;
                                $info = ($product->order_items_count ? "Produk ini ada di {$product->order_items_count} pesanan. Riwayat tetap tersimpan, tapi produk" : 'Produk ini belum pernah dipesan. Setelah dihapus').' tidak bisa dipesan lagi.';
                            @endphp
                            <tr @class(['is-archived' => $archived])>
                                <td><x-product-cell :$product :sub="$product->variant_label" :href="$edit" /></td>
                                <td class="muted">{{ $product->category }}</td>
                                <td class="t-right num">{{ rp($product->price) }}</td>
                                <td class="t-right num semibold">{{ rp($product->priceFor($reseller)) }}</td>
                                <td style="min-width:160px">
                                    <div class="stack gap-1">
                                        <x-progress :value="$product->filledPercent()" :tone="$product->filledPercent() >= 90 ? 'gold' : ''" />
                                        <span class="xs subtle num">{{ angka($product->sold) }} / {{ angka($product->quota) }}</span>
                                    </div>
                                </td>
                                <td><x-badge :tone="$product->status === App\Enums\ProductStatus::Active ? 'success' : ''">{{ $product->status->value }}</x-badge></td>
                                <td>
                                    <details class="dropdown">
                                        <summary class="icon-btn" style="width:34px;height:34px;border:0" aria-label="Opsi {{ $product->name }}"><x-icon name="more" size="sm" /></summary>
                                        <div class="dropdown__menu">
                                            <a class="dropdown__item" href="{{ $edit }}"><x-icon name="edit" size="sm" />Edit</a>
                                            <a class="dropdown__item" href="#" data-open="m-khusus"><x-icon name="tag" size="sm" />Harga khusus</a>
                                            <button class="dropdown__item dropdown__item--danger w-full" type="button" data-open="m-hapus" data-name="{{ $product->name }}" data-info="{{ $info }}" data-url="{{ route('app.products.destroy', $product) }}" data-archive="{{ route('app.products.archive', $product) }}" data-restore="{{ route('app.products.restore', $product) }}"><x-icon name="trash" size="sm" />Hapus</button>
                                        </div>
                                    </details>
                                </td>
                            </tr>
                        @empty
                            <x-empty-row :cols="7" />
                        @endforelse
                    </tbody>
                </table>
            </div>
            <x-pager :paginator="$products" />
        </div>
    </section>
</x-layouts.app>
