<x-layouts.base title="Verifikasi WhatsApp">
    <main class="auth-center">
        <x-logo />
        <div class="card card--raised auth-card stack gap-5">
            <span class="icon-box icon-box--accent icon-box--lg"><x-icon name="chat" /></span>
            <div class="stack gap-2">
                <h1 class="h2">Masukkan kode dari WhatsApp</h1>
                <p class="small muted">Kode 6 digit dikirim ke <b>+62 812 •••• 7890</b></p>
            </div>
            <form class="stack gap-4" data-demo="{{ route('onboarding.profil') }}">
                <div class="otp" data-otp>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 1" autofocus required>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 2" required>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 3" required>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 4" required>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 5" required>
                    <input inputmode="numeric" maxlength="1" aria-label="Digit 6" required>
                </div>
                <p class="small muted">Belum menerima? <button class="semibold" type="button" style="color:var(--text)" data-toast="{&quot;title&quot;:&quot;Kode dikirim ulang&quot;,&quot;tone&quot;:&quot;light&quot;}">Kirim ulang</button></p>
                <button class="btn btn--primary btn--block" type="submit"><span>Verifikasi</span></button>
            </form>
            <div class="alert">
                <x-icon name="shield" size="sm" />
                <span>Jangan bagikan kode ini ke siapa pun, termasuk yang mengaku tim Prapesan.</span>
            </div>
        </div>
        <a class="small muted row gap-2" href="{{ route('login') }}"><x-icon name="chevL" size="sm" />Kembali ke halaman masuk</a>
    </main>
</x-layouts.base>
