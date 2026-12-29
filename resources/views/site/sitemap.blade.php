<x-layouts.base title="Semua halaman">
    <header class="site-header">
        <div class="container site-header__inner">
            <x-logo />
            <nav class="site-nav" aria-label="Dokumentasi">
                <a href="{{ route('styleguide') }}">Styleguide</a>
                <a href="{{ route('sitemap') }}">Semua halaman</a>
                <a href="{{ route('home') }}">Website</a>
            </nav>
        </div>
    </header>
    <main class="container" style="padding-bottom:80px">
        <div class="section-head section-head--left" style="padding-top:48px;margin-bottom:8px">
            <span class="eyebrow">Sitemap</span>
            <h1 class="display">Semua halaman</h1>
            <p class="lead">46 halaman statis. Klik untuk membuka; setiap halaman responsif desktop dan HP.</p>
        </div>
        <section class="doc-section" id="website-publik">
            <div>
                <h2 class="h2">Website publik</h2>
                <p class="small muted mt-1">5 halaman</p>
            </div>
            <div class="grid grid-3">
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('home') }}">
                    <span class="stack">
                        <span class="semibold small">Sistem pre order untuk UMKM</span>
                        <span class="xs subtle mono">index.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('fitur') }}">
                    <span class="stack"><span class="semibold small">Fitur</span><span class="xs subtle mono">fitur.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('harga') }}">
                    <span class="stack"><span class="semibold small">Harga</span><span class="xs subtle mono">harga.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('demo') }}">
                    <span class="stack"><span class="semibold small">Jadwalkan demo</span><span class="xs subtle mono">demo.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ url('404') }}">
                    <span class="stack">
                        <span class="semibold small">Halaman tidak ditemukan</span>
                        <span class="xs subtle mono">404.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
            </div>
        </section>
        <section class="doc-section" id="autentikasi-onboarding">
            <div>
                <h2 class="h2">Autentikasi &amp; onboarding</h2>
                <p class="small muted mt-1">9 halaman</p>
            </div>
            <div class="grid grid-3">
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('register') }}">
                    <span class="stack"><span class="semibold small">Daftar</span><span class="xs subtle mono">daftar.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('login') }}">
                    <span class="stack"><span class="semibold small">Masuk</span><span class="xs subtle mono">masuk.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('password.request') }}">
                    <span class="stack"><span class="semibold small">Lupa kata sandi</span><span class="xs subtle mono">lupa-sandi.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('verification') }}">
                    <span class="stack">
                        <span class="semibold small">Verifikasi WhatsApp</span>
                        <span class="xs subtle mono">verifikasi.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('onboarding.profil') }}">
                    <span class="stack">
                        <span class="semibold small">Onboarding · Profil usaha</span>
                        <span class="xs subtle mono">onboarding-profil.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('onboarding.harga') }}">
                    <span class="stack">
                        <span class="semibold small">Onboarding · Level harga</span>
                        <span class="xs subtle mono">onboarding-harga.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('onboarding.produk') }}">
                    <span class="stack">
                        <span class="semibold small">Onboarding · Produk pertama</span>
                        <span class="xs subtle mono">onboarding-produk.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('onboarding.mitra') }}">
                    <span class="stack">
                        <span class="semibold small">Onboarding · Undang mitra</span>
                        <span class="xs subtle mono">onboarding-mitra.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('onboarding.selesai') }}">
                    <span class="stack">
                        <span class="semibold small">Toko siap</span>
                        <span class="xs subtle mono">onboarding-selesai.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
            </div>
        </section>
        <section class="doc-section" id="dashboard-owner-app-">
            <div>
                <h2 class="h2">Dashboard owner (app/)</h2>
                <p class="small muted mt-1">19 halaman</p>
            </div>
            <div class="grid grid-3">
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.dashboard') }}">
                    <span class="stack"><span class="semibold small">Beranda</span><span class="xs subtle mono">app/index.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.sessions.index') }}">
                    <span class="stack"><span class="semibold small">Sesi PO</span><span class="xs subtle mono">app/sesi-po.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.sessions.index') }}">
                    <span class="stack">
                        <span class="semibold small">PO Lebaran · Batch 2</span>
                        <span class="xs subtle mono">app/sesi-po-detail.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.sessions.create') }}">
                    <span class="stack">
                        <span class="semibold small">Buat sesi PO</span>
                        <span class="xs subtle mono">app/sesi-po-baru.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.products.index') }}">
                    <span class="stack"><span class="semibold small">Produk</span><span class="xs subtle mono">app/produk.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.products.empty') }}">
                    <span class="stack">
                        <span class="semibold small">Produk (kosong)</span>
                        <span class="xs subtle mono">app/produk-kosong.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.products.create') }}">
                    <span class="stack">
                        <span class="semibold small">Edit produk</span>
                        <span class="xs subtle mono">app/produk-form.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.levels.index') }}">
                    <span class="stack">
                        <span class="semibold small">Level harga</span>
                        <span class="xs subtle mono">app/level-harga.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.partners.index') }}">
                    <span class="stack"><span class="semibold small">Mitra</span><span class="xs subtle mono">app/mitra.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.partners.index') }}">
                    <span class="stack">
                        <span class="semibold small">Annisa Hijab</span>
                        <span class="xs subtle mono">app/mitra-detail.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.orders.index') }}">
                    <span class="stack"><span class="semibold small">Pesanan</span><span class="xs subtle mono">app/pesanan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.orders.index') }}">
                    <span class="stack">
                        <span class="semibold small">PO-2B-0246</span>
                        <span class="xs subtle mono">app/pesanan-detail.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.invoices.index') }}">
                    <span class="stack"><span class="semibold small">Tagihan</span><span class="xs subtle mono">app/tagihan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.rekap') }}">
                    <span class="stack"><span class="semibold small">Rekap produksi</span><span class="xs subtle mono">app/rekap.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.reports') }}">
                    <span class="stack"><span class="semibold small">Laporan</span><span class="xs subtle mono">app/laporan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.settings') }}">
                    <span class="stack"><span class="semibold small">Pengaturan</span><span class="xs subtle mono">app/pengaturan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.team') }}">
                    <span class="stack">
                        <span class="semibold small">Tim &amp; akses</span>
                        <span class="xs subtle mono">app/pengaturan-tim.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.subscription') }}">
                    <span class="stack"><span class="semibold small">Langganan</span><span class="xs subtle mono">app/langganan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('app.loading') }}">
                    <span class="stack">
                        <span class="semibold small">Memuat (skeleton)</span>
                        <span class="xs subtle mono">app/memuat.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
            </div>
        </section>
        <section class="doc-section" id="portal-reseller-toko-">
            <div>
                <h2 class="h2">Portal reseller (toko/)</h2>
                <p class="small muted mt-1">11 halaman</p>
            </div>
            <div class="grid grid-3">
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.catalog') }}">
                    <span class="stack">
                        <span class="semibold small">Katalog Nurra Label</span>
                        <span class="xs subtle mono">toko/index.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.join') }}">
                    <span class="stack">
                        <span class="semibold small">Gabung jadi mitra Nurra Label</span>
                        <span class="xs subtle mono">toko/gabung.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.catalog') }}">
                    <span class="stack"><span class="semibold small">Gamis Alesha</span><span class="xs subtle mono">toko/produk.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.cart') }}">
                    <span class="stack"><span class="semibold small">Keranjang</span><span class="xs subtle mono">toko/keranjang.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.checkout') }}">
                    <span class="stack"><span class="semibold small">Checkout</span><span class="xs subtle mono">toko/checkout.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.invoices') }}">
                    <span class="stack"><span class="semibold small">Bayar DP</span><span class="xs subtle mono">toko/bayar.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.orders') }}">
                    <span class="stack">
                        <span class="semibold small">Pembayaran berhasil</span>
                        <span class="xs subtle mono">toko/sukses.html</span>
                    </span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.orders') }}">
                    <span class="stack"><span class="semibold small">Pesanan saya</span><span class="xs subtle mono">toko/pesanan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.invoices') }}">
                    <span class="stack"><span class="semibold small">Tagihan saya</span><span class="xs subtle mono">toko/tagihan.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.account') }}">
                    <span class="stack"><span class="semibold small">Akun saya</span><span class="xs subtle mono">toko/akun.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('toko.notifications') }}">
                    <span class="stack"><span class="semibold small">Notifikasi</span><span class="xs subtle mono">toko/notifikasi.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
            </div>
        </section>
        <section class="doc-section" id="dokumentasi">
            <div>
                <h2 class="h2">Dokumentasi</h2>
                <p class="small muted mt-1">2 halaman</p>
            </div>
            <div class="grid grid-3">
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('styleguide') }}">
                    <span class="stack"><span class="semibold small">Styleguide</span><span class="xs subtle mono">styleguide.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
                <a class="card row between gap-3" style="padding:14px 16px" href="{{ route('sitemap') }}">
                    <span class="stack"><span class="semibold small">Semua halaman</span><span class="xs subtle mono">sitemap.html</span></span>
                    <x-icon name="chevR" size="sm" />
                </a>
            </div>
        </section>
    </main>
</x-layouts.base>
