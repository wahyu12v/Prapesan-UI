<dialog id="cmdk" class="modal cmdk" aria-label="Pencarian cepat" data-search-url="{{ route('app.search') }}">
    <div class="cmdk__input">
        <x-icon name="search" />
        <input type="text" placeholder="Cari mitra, pesanan, atau aksi…" data-autofocus aria-label="Kata kunci" autocomplete="off">
        <span class="kbd">Esc</span>
    </div>
    <div style="padding-bottom:8px;max-height:60vh;overflow:auto">
        <div data-cmdk-results></div>
        <div class="cmdk__group">AKSI CEPAT</div>
        @foreach ([['app.sessions.create', 'plus', 'Buat sesi PO baru'], ['app.products.create', 'package', 'Tambah produk'], ['app.orders.index', 'cart', 'Lihat semua pesanan'], ['app.partners.index', 'users', 'Lihat semua mitra'], ['app.rekap', 'layers', 'Lihat rekap produksi']] as [$route, $icon, $label])
            <a class="cmdk__item" href="{{ route($route) }}" data-static><x-icon :name="$icon" size="sm" /><span class="grow">{{ $label }}</span></a>
        @endforeach
    </div>
    <div class="row gap-4 xs subtle" style="padding:10px 20px;border-top:1px solid var(--border)"><span>↑↓ pilih</span><span>↵ buka</span><span>Esc tutup</span></div>
</dialog>
