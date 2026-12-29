<x-layouts.base title="Toko siap">
    <main class="auth-center" data-confetti>
        <div class="success-burst">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
        </div>
        <h1 class="display t-center" style="max-width:760px">Tokomu siap terima pesanan!</h1>
        <p class="lead t-center" style="max-width:560px">24 produk dan 4 level harga sudah tersimpan. Langkah berikutnya: buka sesi PO pertamamu.</p>
        <div class="row wrap center gap-3">
            <span class="pill"><x-icon name="package" size="sm" />24 produk</span>
            <span class="pill"><x-icon name="tag" size="sm" />4 level harga</span>
            <span class="pill"><x-icon name="users" size="sm" />12 undangan terkirim</span>
        </div>
        <div class="row wrap center gap-3">
            <a class="btn btn--primary btn--lg" href="{{ route('app.sessions.create') }}"><span>Buka sesi PO pertama</span><x-icon name="arrowR" size="sm" /></a>
            <a class="btn btn--secondary btn--lg" href="{{ route('app.dashboard') }}"><span>Ke dashboard</span></a>
        </div>
    </main>
</x-layouts.base>
