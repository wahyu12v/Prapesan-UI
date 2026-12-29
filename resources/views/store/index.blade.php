<x-layouts.store :title="'Katalog '.$storeName" active="Katalog">
    <div class="card card--dark on-dark po-banner wrap" style="padding:28px 32px">
        <img class="po-banner__art" src="/assets/img/3d/calendar.webp" alt="" width="600" height="600">
        @if ($session)
            <div class="grow" style="min-width:200px">
                <div class="row gap-2">
                    <span class="badge badge--gold">PO dibuka</span>
                    <span class="xs" style="color:#D6E4FF">Ready estimasi {{ $session->ready_at->translatedFormat('j F') }}</span>
                </div>
                <h1 class="h2 mt-2">{{ $session->name }}</h1>
                <p class="small" style="color:#DCE8FF">DP {{ $session->deposit_percent }}% saat checkout, pelunasan H-{{ $session->settlement_days }} sebelum ready.</p>
            </div>
            <div class="stack gap-1" style="align-items:flex-start">
                <span class="xs" style="color:#D6E4FF">PO tutup dalam</span>
                <div class="countdown" data-countdown="{{ $secondsLeft }}" role="timer" aria-label="Sisa waktu PO"><span data-h>00</span>:<span data-m>00</span>:<span data-s>00</span></div>
            </div>
        @else
            <div class="grow" style="min-width:200px">
                <span class="badge">PO ditutup</span>
                <h1 class="h2 mt-2">Belum ada PO yang dibuka</h1>
                <p class="small" style="color:#DCE8FF">Kamu tetap bisa melihat katalog. Pesanan dibuka lagi di sesi berikutnya.</p>
            </div>
        @endif
    </div>
    <div class="row wrap between gap-3">
        <label class="search" style="width:min(360px,100%)">
            <x-icon name="search" size="sm" />
            <input type="search" placeholder="Cari produk…" aria-label="Cari produk" value="{{ request('q') }}" data-param="q">
        </label>
        <x-param-chips param="kategori" :options="App\Models\Product::CATEGORIES" />
    </div>
    <div class="stack gap-5" data-part="list">
        <div class="product-grid" id="grid">
            @forelse ($products as $product)
                <div>
                    <a class="product-card" href="{{ route('toko.product', $product) }}">
                        <div class="product-card__img"><img src="{{ $product->imageUrl() }}" alt="{{ $product->name }}" loading="lazy" width="400" height="400">@if ($featured->has($product->id))<span class="badge badge--gold">PO</span>@elseif ($product->is_new)<span class="badge">Baru</span>@endif</div>
                        <div class="product-card__body">
                            <span class="small semibold truncate">{{ $product->name }}</span>
                            <span class="xs subtle">{{ $product->variant_label }}</span>
                            @if ($product->priceFor($partner->level) < $product->price)
                                <span class="price-old mt-2">{{ rp($product->price) }}</span>
                            @endif
                            <span class="price">{{ rp($product->priceFor($partner->level)) }}</span>
                            <div class="mt-2"><x-progress :value="$product->filledPercent()" :tone="$product->filledPercent() >= 90 ? 'gold' : ''" /></div>
                            <span class="xs subtle mt-1">{{ $product->remaining() ? 'Sisa kuota '.angka($product->remaining()) : 'Kuota habis' }}</span>
                        </div>
                    </a>
                </div>
            @empty
                <p class="muted small demo-empty">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</p>
            @endforelse
        </div>
        @if ($products->hasPages())
            <div class="card"><x-pager :paginator="$products" /></div>
        @endif
    </div>
    <p class="xs subtle t-center">Harga yang tampil adalah harga level {{ $partner->level->name }} kamu. Dibangun oleh selesaiin.web.id</p>
</x-layouts.store>
