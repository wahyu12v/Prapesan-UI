@php
    $isNew = ! $product->exists;
    $factor = $isNew ? '' : (float) $product->discount_factor;
    $thumbs = collect([$product->image, 'gamis-raya', 'gamis-kaila', 'set-zahwa'])->unique()->take(3);
@endphp
<x-layouts.app :title="$isNew ? 'Tambah produk' : 'Edit produk'" active="Produk">
    <x-slot:crumbs><a href="{{ route('app.products.index') }}">Produk</a><x-icon name="chevR" size="sm" /><span aria-current="page">{{ $isNew ? 'Tambah baru' : $product->name }}</span></x-slot>
    <x-slot:heading>{{ $isNew ? 'Tambah produk' : $product->name }}</x-slot>
    @unless ($isNew)
        <x-slot:badge><x-badge :tone="$product->status === App\Enums\ProductStatus::Active ? 'success' : ''">{{ $product->status->value }}</x-badge></x-slot>
    @endunless
    <x-slot:actions>
        @if ($product->status === App\Enums\ProductStatus::Active && ! $isNew)
            <a class="btn btn--secondary" href="{{ route('toko.product', $product) }}"><x-icon name="eye" size="sm" /><span>Pratinjau di toko</span></a>
        @endif
        <button class="btn btn--primary" type="button" data-act="product-save"><span>{{ $isNew ? 'Simpan produk' : 'Simpan perubahan' }}</span></button>
    </x-slot>
    <x-slot:modals><x-special-price-dialog :product="$product->name ?: null" /></x-slot>

    <div class="layout-aside" data-product-form data-method="{{ $isNew ? 'POST' : 'PUT' }}" data-url="{{ $isNew ? route('app.products.store') : route('app.products.update', $product) }}">
        <div class="stack gap-6">
            <x-panel title="Informasi dasar" body-class="stack gap-4">
                <div class="field">
                    <label class="label" for="p-name">Nama produk</label>
                    <input class="input" id="p-name" type="text" name="name" value="{{ $product->name }}" maxlength="120" @if ($isNew) placeholder="Contoh: Gamis Alesha" @endif>
                </div>
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="p-category">Kategori</label>
                        <select class="select" id="p-category" name="category">
                            @foreach (App\Models\Product::CATEGORIES as $category)
                                <option @selected($category === $product->category)>{{ $category }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="field">
                        <label class="label" for="p-weight">Berat</label>
                        <div class="input-group">
                            <input class="input" id="p-weight" type="text" inputmode="numeric" name="weight" value="{{ $product->weight }}">
                            <span class="input-group__addon">gram</span>
                        </div>
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="p-description">Deskripsi</label>
                    <textarea class="textarea" id="p-description" name="description" maxlength="2000">{{ $product->description }}</textarea>
                </div>
            </x-panel>
            <x-panel title="Varian" body-class="stack gap-4">
                @foreach (['colors' => 'Warna', 'sizes' => 'Ukuran'] as $kind => $label)
                    <div class="field">
                        <span class="label">{{ $label }}</span>
                        <div class="chips" data-chips="{{ $kind }}">
                            @foreach ($product->$kind as $value)
                                <span class="chip is-active">{{ $value }} <x-icon name="x" size="sm" /></span>
                            @endforeach
                            <button class="chip" type="button"><x-icon name="plus" size="sm" />Tambah</button>
                        </div>
                    </div>
                @endforeach
                <p class="xs subtle">Klik varian untuk melepasnya. Perubahan berlaku setelah disimpan.</p>
            </x-panel>
            <x-panel title="Harga per level" sub="Harga eceran diisi, level lain dihitung otomatis dari aturan potongan" flush>
                <x-slot:action><button class="btn btn--secondary btn--sm" type="button" data-open="m-khusus"><x-icon name="tag" size="sm" /><span>Harga khusus mitra</span></button></x-slot>
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Ukuran</th>
                                <th class="t-right">Eceran</th>
                                @foreach ($levels as $level)
                                    <th class="t-right">{{ $level->name }}</th>
                                @endforeach
                            </tr>
                        </thead>
                        <tbody data-price-rows data-factor="{{ $factor }}">
                            @foreach ($product->sizes as $size)
                                <tr data-size="{{ $size }}">
                                    <td class="semibold">{{ $size }}</td>
                                    <td class="t-right">
                                        <div class="input-group" style="width:150px;margin-left:auto">
                                            <span class="input-group__addon">Rp</span>
                                            <input class="input num" style="height:34px" inputmode="numeric" aria-label="Harga eceran {{ $size }}" value="{{ $isNew ? '' : angka($product->priceFor(null, $size)) }}">
                                        </div>
                                    </td>
                                    @foreach ($levels as $level)
                                        <td class="t-right num" data-discount="{{ $level->discount }}">{{ $isNew ? '—' : rp($product->priceFor($level, $size)) }}</td>
                                    @endforeach
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </x-panel>
        </div>
        <div class="stack gap-6">
            <x-panel title="Foto produk" body-class="stack gap-3">
                <img style="border-radius:12px" src="{{ $product->imageUrl() }}" alt="Foto utama {{ $product->name }}" width="400" height="400">
                <div class="grid grid-4 keep-2" style="gap:8px">
                    @foreach ($thumbs as $image)
                        <img style="border-radius:10px" src="{{ asset("assets/img/produk/{$image}.webp") }}" alt="" loading="lazy" width="400" height="400">
                    @endforeach
                    <button class="dropzone" style="padding:0;aspect-ratio:1;justify-content:center;cursor:pointer" type="button" aria-label="Tambah foto" data-toast='{"title":"Foto masih memakai contoh","desc":"Unggah foto produk belum tersedia","tone":"light"}'><x-icon name="plus" /></button>
                </div>
            </x-panel>
            <x-panel title="Status & tampilan" body-class="stack gap-4">
                <label class="switch"><input type="checkbox" role="switch" name="visible" @checked($product->status === App\Enums\ProductStatus::Active)><span>Tampil di katalog</span></label>
                <label class="switch"><input type="checkbox" role="switch" name="is_orderable" @checked($product->is_orderable)><span>Bisa dipesan di sesi PO</span></label>
                <label class="switch"><input type="checkbox" role="switch" name="is_new" @checked($product->is_new)><span>Tandai produk baru</span></label>
            </x-panel>
        </div>
    </div>
</x-layouts.app>
