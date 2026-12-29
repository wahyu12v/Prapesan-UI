@php
    $level = $partner->level;
    $price = $product->priceFor($level);
    $color = $product->colors[0] ?? null;
    $left = $product->remaining();
    $canOrder = $product->is_orderable && $left > 0;
@endphp
<x-layouts.store :title="$product->name" active="Katalog" :back="route('toko.catalog')">
    <x-slot:heading>{{ $product->name }}</x-slot>
    <x-slot:sub>{{ $session?->name ?? 'PO sedang ditutup' }}</x-slot>
    <x-slot:modals>
        <dialog class="sheet" id="s-varian" aria-labelledby="s-varian-title">
            <span class="sheet__handle" aria-hidden="true"></span>
            <div class="row between gap-3" style="margin-bottom:14px">
                <h2 class="h3" id="s-varian-title">Pilih varian &amp; jumlah</h2>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="row gap-3">
                <img class="thumb" src="{{ $product->imageUrl() }}" alt="" loading="lazy" width="400" height="400">
                <div>
                    <div class="semibold">{{ $product->name }}@if ($color) · <span data-color-name>{{ $color }}</span>@endif</div>
                    <div class="price">{{ rp($price) }} <span class="xs subtle">/ pcs</span></div>
                </div>
            </div>
            <div class="stack gap-3">
                @foreach ($product->sizes as $size)
                    <div class="row between">
                        <span class="semibold">{{ $size }}@if ($product->size_surcharges[$size] ?? 0) <span class="xs subtle">+{{ rp($product->size_surcharges[$size]) }}</span>@endif</span>
                        <x-qty label="Jumlah ukuran {{ $size }}" data-size="{{ $size }}" data-price="{{ $product->priceFor($level, $size) }}" />
                    </div>
                @endforeach
            </div>
            <div class="alert alert--note">
                <x-icon name="tag" size="sm" />
                <span>Tambah 12 pcs lagi untuk diskon jumlah Rp 5.000/pcs.</span>
            </div>
            <button class="btn btn--primary btn--lg btn--block" type="button" data-act="sheet-add" data-next="{{ route('toko.cart') }}"><span>Pilih jumlah dulu</span></button>
        </dialog>
    </x-slot>

    <div class="pdp" data-product="{{ $product->slug }}" data-url="{{ route('toko.cart.store') }}">
        <div class="stack gap-3">
            <div class="pdp__img"><img src="{{ $product->imageUrl() }}" alt="{{ $product->name }}" width="400" height="400"></div>
            <div class="grid grid-4 keep-2" style="gap:8px">
                @foreach ($gallery as $image)
                    <button class="pdp__img" type="button" style="border-radius:12px{{ $loop->first ? ';outline:2px solid var(--primary);outline-offset:2px' : '' }}" aria-label="Foto {{ $loop->iteration }}"><img src="/assets/img/produk/{{ $image }}.webp" alt="" loading="lazy" width="400" height="400"></button>
                @endforeach
            </div>
        </div>
        <div class="stack gap-5">
            <div class="stack gap-2">
                <div class="row gap-2">
                    @if ($product->filledPercent() >= 90)
                        <span class="badge badge--gold">Terlaris</span>
                    @elseif ($product->is_new)
                        <span class="badge badge--gold">Baru</span>
                    @endif
                    <span class="badge">{{ $session ? 'PO · ready '.$session->ready_at->translatedFormat('j M') : 'PO ditutup' }}</span>
                </div>
                <h1 class="h1">{{ $product->name }}</h1>
                <p class="muted">{{ $product->description }}</p>
            </div>
            <div class="card card--flat stack gap-2" style="padding:16px 18px;background:var(--c-blue-50);border-color:#B7D0FF">
                <span class="xs semibold" style="color:var(--c-blue-600)">HARGA {{ Str::upper($level->name) }} KAMU</span>
                <div class="row gap-3">
                    <span class="h1 price">{{ rp($price) }}</span>
                    @if ($price < $product->price)
                        <span class="price-old">{{ rp($product->price) }}</span>
                    @endif
                </div>
                <span class="xs muted">Diskon jumlah ≥ 12 pcs: potong Rp 5.000/pcs</span>
            </div>
            @if ($color)
                <fieldset class="field" style="border:0">
                    <legend class="label" style="margin-bottom:8px">Warna: <span class="muted" data-color-name>{{ $color }}</span></legend>
                    <div class="row wrap gap-3">
                        @foreach ($product->colors as $name)
                            <label title="{{ $name }}" data-color="{{ $name }}" @class(['is-active' => $loop->first])><input class="sr-only" type="radio" aria-label="{{ $name }}" name="w" @checked($loop->first)><span class="swatch" style="background:{{ App\Models\Product::SWATCHES[$name] ?? '#CBD5E3' }}"></span></label>
                        @endforeach
                    </div>
                </fieldset>
            @endif
            <fieldset class="field" style="border:0">
                <legend class="label" style="margin-bottom:8px">Ukuran</legend>
                <div class="chips" data-chip-group="single">
                    @foreach ($product->sizes as $size)
                        @php($active = $loop->index === min(1, count($product->sizes) - 1))
                        <button @class(['chip', 'is-active' => $active]) type="button" aria-pressed="{{ $active ? 'true' : 'false' }}">{{ $size }}</button>
                    @endforeach
                </div>
                @if (count($product->sizes) > 1)
                    <a data-act="size-chart" data-name="{{ $product->name }}" class="xs semibold mt-2 row gap-1" href="#"><x-icon name="file" size="sm" />Lihat tabel ukuran</a>
                @endif
            </fieldset>
            <div class="stack gap-2">
                <x-progress :value="$product->filledPercent()" :tone="$product->filledPercent() >= 90 ? 'gold' : ''" aria-label="Kuota terpakai" />
                <span class="xs subtle">{{ angka($product->sold) }} dari {{ angka($product->quota) }} pcs sudah dipesan · sisa {{ angka($left) }}</span>
            </div>
            <div class="row gap-3 hide-mobile">
                <x-qty label="Jumlah" value="6" />
                <button class="btn btn--primary btn--lg grow" type="button" data-act="cart-add" @disabled(! $canOrder)>
                    <x-icon name="cart" size="sm" />
                    <span>{{ $canOrder ? 'Tambah ke keranjang' : 'Kuota habis' }}</span>
                </button>
            </div>
            <div class="card card--flat stack gap-3" style="padding:16px 18px">
                @if ($session)
                    <x-kv label="Skema bayar">DP {{ $session->deposit_percent }}% · pelunasan H-{{ $session->settlement_days }}</x-kv>
                    <x-kv label="Estimasi ready">{{ $session->ready_at->translatedFormat('j F Y') }}</x-kv>
                @endif
                <x-kv label="Berat">{{ angka($product->weight) }} g / pcs</x-kv>
            </div>
        </div>
    </div>
    <div class="sticky-bar show-mobile">
        <div class="grow">
            <div class="xs subtle">Harga {{ Str::lower($level->name) }}</div>
            <div class="price">{{ rp($price) }}</div>
        </div>
        <button class="btn btn--primary btn--lg" type="button" data-open="s-varian" @disabled(! $canOrder)><span>{{ $canOrder ? 'Pilih varian' : 'Kuota habis' }}</span></button>
    </div>
</x-layouts.store>
