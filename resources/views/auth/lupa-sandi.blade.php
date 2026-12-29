<x-layouts.base title="Lupa kata sandi">
    <main class="auth-center">
        <x-logo />
        <div class="card card--raised auth-card stack gap-5">
            <span class="icon-box icon-box--accent icon-box--lg"><x-icon name="lock" /></span>
            <div class="stack gap-2">
                <h1 class="h2">Lupa kata sandi?</h1>
                <p class="small muted">Masukkan email atau nomor WhatsApp yang terdaftar. Kami kirim link untuk membuat sandi baru.</p>
            </div>
            <form class="stack gap-4" novalidate="" data-reveal-next>
                <div class="field">
                    <label class="label" for="f-7eyan9">Email atau No. WhatsApp</label>
                    <input class="input" id="f-7eyan9" type="text" placeholder="nama@usaha.id" required name="f-7eyan9">
                </div>
                <button class="btn btn--primary btn--block" type="submit"><span>Kirim link reset</span></button>
            </form>
            <div class="alert alert--success" hidden role="status">
                <x-icon name="check" size="sm" />
                <span>Link reset terkirim ke WhatsApp 0812 •••• 7890. Berlaku 30 menit.</span>
            </div>
        </div>
        <a class="small muted row gap-2" href="{{ route('login') }}"><x-icon name="chevL" size="sm" />Kembali ke halaman masuk</a>
    </main>
</x-layouts.base>
