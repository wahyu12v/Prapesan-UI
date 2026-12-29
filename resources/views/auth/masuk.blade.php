<x-layouts.base title="Masuk">
    <main class="auth">
        <div class="auth__form">
            <x-logo />
            <div class="auth__inner">
                <div class="stack gap-2">
                    <h1 class="h1">Selamat datang kembali</h1>
                    <p class="muted">Masuk ke dashboard usahamu.</p>
                </div>
                @if (config('prapesan.demo'))
                    <section class="stack gap-3" aria-labelledby="demo-login-title">
                        <h2 class="small semibold" id="demo-login-title" style="letter-spacing:0">Masuk cepat dengan data demo</h2>
                        <div class="demo-login">
                            <form method="post" action="{{ route('login.demo', 'owner') }}">@csrf<button type="submit"><span class="icon-box icon-box--dark"><x-icon name="user" /></span><span class="stack"><span class="small semibold">Pemilik toko</span><span class="xs muted">Akses penuh</span></span></button></form>
                            <form method="post" action="{{ route('login.demo', 'admin') }}">@csrf<button type="submit"><span class="icon-box"><x-icon name="users" /></span><span class="stack"><span class="small semibold">Admin</span><span class="xs muted">Tanpa omzet</span></span></button></form>
                        </div>
                    </section>
                    <div class="row gap-3 xs subtle">
                        <hr class="divider grow">
                        atau masuk dengan akun
                        <hr class="divider grow">
                    </div>
                @endif
                <form class="stack gap-4" method="post" action="{{ route('login.store') }}" novalidate>
                    @csrf
                    <x-form-field name="email" label="Email" type="email" placeholder="nama@usaha.id" autocomplete="email" required />
                    <x-form-field name="password" label="Kata sandi" type="password" placeholder="••••••••" autocomplete="current-password" required>
                        <button class="input-group__addon input-group__addon--plain" type="button" data-password-toggle aria-label="Tampilkan sandi"><x-icon name="eye" size="sm" /></button>
                    </x-form-field>
                    <div class="row between">
                        <label class="check"><input type="checkbox" name="remember" value="1" checked><span>Ingat saya 7 hari</span></label>
                        <a class="small semibold" href="{{ route('password.request') }}">Lupa sandi?</a>
                    </div>
                    <button class="btn btn--primary btn--lg btn--block" type="submit"><span>Masuk</span></button>
                    <div class="row gap-3 xs subtle">
                        <hr class="divider grow">
                        atau
                        <hr class="divider grow">
                    </div>
                    <a class="btn btn--secondary btn--lg btn--block" href="{{ route('verification') }}">
                        <x-icon name="chat" size="sm" />
                        <span>Masuk dengan kode WhatsApp</span>
                    </a>
                </form>
                <div class="alert">
                    <x-icon name="info" size="sm" />
                    <span>Reseller masuk lewat link toko usaha, misalnya <b>nurralabel.prapesan.id</b>, bukan di halaman ini.</span>
                </div>
                <p class="small muted t-center">Belum punya akun? <a class="semibold" style="color:var(--text)" href="{{ route('register') }}">Coba gratis 14 hari</a></p>
            </div>
            <p class="xs subtle">© 2027 Prapesan · Dibangun oleh selesaiin.web.id</p>
        </div>
        <aside class="auth__aside" aria-hidden="true">
            <img src="/assets/img/3d/auth.webp" alt="" width="900" height="1140">
            <blockquote class="h3" style="max-width:440px">“Order hampers dari 40 reseller sekarang masuk satu tempat, DP-nya langsung tercatat.”</blockquote>
            <span class="small muted">Bu Ratna · Dapur Bu Ratna (ilustrasi)</span>
            <div class="row gap-8 mt-4">
                <div>
                    <div class="h3" style="color:var(--primary)">15 mnt</div>
                    <div class="xs muted">setup awal</div>
                </div>
                <div>
                    <div class="h3" style="color:var(--primary)">0</div>
                    <div class="xs muted">spreadsheet</div>
                </div>
                <div>
                    <div class="h3" style="color:var(--primary)">14 hari</div>
                    <div class="xs muted">uji coba gratis</div>
                </div>
            </div>
        </aside>
    </main>
</x-layouts.base>
