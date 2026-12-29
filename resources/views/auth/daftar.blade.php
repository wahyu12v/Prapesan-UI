<x-layouts.base title="Daftar">
    <main class="auth">
        <div class="auth__form">
            <x-logo />
            <div class="auth__inner">
                <div class="stack gap-2">
                    <h1 class="h1">Daftarkan usahamu</h1>
                    <p class="muted">Gratis 14 hari, tanpa kartu kredit. Cocok untuk semua jenis UMKM.</p>
                </div>
                <form class="stack gap-4" data-demo="{{ route('verification') }}" novalidate="">
                    <div class="grid grid-2" style="gap:16px">
                        <div class="field">
                            <label class="label" for="f-zfbv3j">Nama lengkap</label>
                            <input class="input" id="f-zfbv3j" type="text" placeholder="Rina Aulia" required autocomplete="name" name="f-zfbv3j">
                        </div>
                        <div class="field">
                            <label class="label" for="f-qlovqa">No. WhatsApp</label>
                            <div class="input-group">
                                <span class="input-group__addon">+62</span>
                                <input class="input" id="f-qlovqa" type="tel" placeholder="812 3456 7890" required autocomplete="tel-national" name="f-qlovqa">
                            </div>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label" for="f-gxtrum">Email</label>
                        <input class="input" id="f-gxtrum" type="email" placeholder="nama@usaha.id" required autocomplete="email" name="f-gxtrum">
                    </div>
                    <div class="field">
                        <label class="label" for="f-ancr9r">Nama usaha</label>
                        <input class="input" id="f-ancr9r" type="text" placeholder="Nurra Label" required name="f-ancr9r">
                    </div>
                    <div class="field is-valid">
                        <label class="label" for="f-su5cw2">Alamat toko</label>
                        <div class="input-group">
                            <input class="input" id="f-su5cw2" type="text" name="f-su5cw2" value="nurralabel">
                            <span class="input-group__addon">.prapesan.id</span>
                        </div>
                        <span class="hint">✓ Tersedia. Link ini dibagikan ke reseller.</span>
                    </div>
                    <div class="field">
                        <label class="label" for="f-uhi5br">Kata sandi</label>
                        <div class="input-group">
                            <input class="input" id="f-uhi5br" type="password" placeholder="Minimal 8 karakter" required minLength="8" autocomplete="new-password" name="f-uhi5br">
                            <button class="input-group__addon input-group__addon--plain" type="button" data-password-toggle aria-label="Tampilkan sandi">
                                <x-icon name="eye" size="sm" />
                            </button>
                        </div>
                        <span class="hint">Minimal 8 karakter, campur huruf dan angka.</span>
                    </div>
                    <label class="check">
                        <input type="checkbox" checked>
                        <span>Saya setuju dengan <a target="_blank" class="semibold" href="{{ route('syarat') }}" style="text-decoration:underline">Syarat Layanan</a> dan <a target="_blank" class="semibold" href="{{ route('privasi') }}" style="text-decoration:underline">Kebijakan Privasi</a></span>
                    </label>
                    <button class="btn btn--primary btn--lg btn--block" type="submit"><span>Buat akun &amp; mulai uji coba</span></button>
                </form>
                <p class="small muted t-center">Sudah punya akun? <a class="semibold" style="color:var(--text)" href="{{ route('login') }}">Masuk</a></p>
            </div>
            <p class="xs subtle">© 2027 Prapesan · Dibangun oleh selesaiin.web.id</p>
        </div>
        <aside class="auth__aside" aria-hidden="true">
            <img src="/assets/img/3d/auth.webp" alt="" width="900" height="1140">
            <blockquote class="h3" style="max-width:440px">“Rekap PO Lebaran yang dulu tiga hari, sekarang selesai saat PO tutup.”</blockquote>
            <span class="small muted">Rina A. · Owner Nurra Label (ilustrasi)</span>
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
