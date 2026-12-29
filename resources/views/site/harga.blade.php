<x-layouts.site title="Harga" active="Harga">
    <section class="hero" style="padding-bottom:24px">
        <div class="container section-head" style="margin-bottom:0">
            <span class="eyebrow">Harga</span>
            <h1 class="display">Harga ramah UMKM, ada batas atasnya</h1>
            <p class="lead">Semua paket bisa dicoba gratis 14 hari. Tanpa kartu kredit.</p>
            <div class="segmented" role="tablist">
                <button role="tab" aria-selected="true">Bulanan</button>
                <button role="tab" aria-selected="false">Tahunan · hemat 2 bulan</button>
            </div>
        </div>
    </section>
    <section class="section" style="padding-top:32px">
        <div class="container">
            <div class="grid grid-3" style="align-items:stretch">
                <article class="card plan">
                    <div class="row between">
                        <h3 class="h3">Mulai</h3>
                    </div>
                    <p class="small muted">UMKM yang baru mulai merapikan PO dari chat dan form.</p>
                    <div class="stack gap-2">
                        <span class="plan__price">Gratis</span>
                        <span class="xs subtle">1% omzet, maks. Rp 99.000/bulan</span>
                    </div>
                    <a class="btn btn--secondary btn--block" href="{{ route('register') }}"><span>Mulai gratis</span></a>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Katalog &amp; form pesanan</span></li>
                        <li><x-icon name="check" size="sm" /><span>Rekap pesanan otomatis</span></li>
                        <li><x-icon name="check" size="sm" /><span>Invoice digital</span></li>
                        <li><x-icon name="check" size="sm" /><span>Hingga 3 level harga</span></li>
                    </ul>
                </article>
                <article class="card plan plan--featured">
                    <div class="row between">
                        <h3 class="h3">Usaha</h3>
                        <span class="badge badge--gold">Paling cocok untuk UMKM</span>
                    </div>
                    <p class="small muted">UMKM dengan PO rutin dan jaringan reseller.</p>
                    <div class="stack gap-2">
                        <span class="plan__price">Rp 249.000</span>
                        <span class="xs subtle">+ 0,3% omzet, maks. Rp 749.000/bulan</span>
                    </div>
                    <a class="btn btn--primary btn--block" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Semua fitur Mulai</span></li>
                        <li><x-icon name="check" size="sm" /><span>Level harga tak terbatas</span></li>
                        <li><x-icon name="check" size="sm" /><span>DP, cicilan, pelunasan otomatis</span></li>
                        <li><x-icon name="check" size="sm" /><span>Rekap produksi per varian</span></li>
                        <li><x-icon name="check" size="sm" /><span>Notifikasi WhatsApp</span></li>
                        <li><x-icon name="check" size="sm" /><span>Pendampingan setup</span></li>
                    </ul>
                </article>
                <article class="card plan">
                    <div class="row between">
                        <h3 class="h3">Jaringan</h3>
                    </div>
                    <p class="small muted">Agen &amp; distributor yang menjual ulang ke reseller.</p>
                    <div class="stack gap-2">
                        <span class="plan__price">Rp 149.000</span>
                        <span class="xs subtle">+ 1% omzet, maks. Rp 249.000/bulan</span>
                    </div>
                    <a class="btn btn--secondary btn--block" href="{{ route('register') }}"><span>Pilih Jaringan</span></a>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Katalog &amp; harga untuk reseller kamu</span></li>
                        <li><x-icon name="check" size="sm" /><span>Pesan ulang ke pemasok 1 klik</span></li>
                        <li><x-icon name="check" size="sm" /><span>Laporan per reseller</span></li>
                        <li><x-icon name="check" size="sm" /><span>Domain sendiri (add-on)</span></li>
                    </ul>
                </article>
            </div>
            <div class="card card--dark on-dark mt-6" data-calc style="padding:28px 32px">
                <div class="row wrap gap-8">
                    <div class="stack gap-4 grow" style="min-width:260px">
                        <div class="row between semibold">
                            <label for="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                            <span class="num" style="color:var(--accent)" data-calc-omzet>Rp 50.000.000</span>
                        </div>
                        <input class="range" id="calc-omzet" type="range" min="5" max="250" step="5" aria-label="Omzet per bulan dalam juta rupiah" value="50">
                        <div class="row between xs subtle"><span>Rp 5 jt</span><span>Rp 250 jt</span></div>
                    </div>
                    <div class="stack gap-1 lp-calc__out">
                        <span class="xs subtle">Estimasi paket Usaha</span>
                        <span class="h2 num" data-calc-fee>Rp 399.000 / bulan</span>
                        <span class="xs muted" data-calc-pct></span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="section section--alt">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Bandingkan paket</span>
                <h2 class="h1">Detail fitur per paket</h2>
            </div>
            <div class="card">
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th style="width:40%">Fitur</th>
                                <th class="t-center">Mulai</th>
                                <th class="t-center" style="background:var(--c-blue-50)">Usaha</th>
                                <th class="t-center">Jaringan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="semibold">Produk &amp; varian</td>
                                <td class="t-center">Hingga 50</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">Tak terbatas</td>
                            </tr>
                            <tr>
                                <td class="semibold">Level harga</td>
                                <td class="t-center">3</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">5</td>
                            </tr>
                            <tr>
                                <td class="semibold">Sesi PO aktif bersamaan</td>
                                <td class="t-center">1</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">3</td>
                            </tr>
                            <tr>
                                <td class="semibold">Pembayaran VA &amp; QRIS</td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">DP, cicilan, pelunasan</td>
                                <td class="t-center">DP saja</td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Rekap produksi per varian</td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Notifikasi WhatsApp otomatis</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Import Excel</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Anggota tim</td>
                                <td class="t-center">1</td>
                                <td class="t-center" style="background:var(--c-blue-50)">5</td>
                                <td class="t-center">3</td>
                            </tr>
                            <tr>
                                <td class="semibold">Pendampingan setup</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
    <section class="section">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Add-on</span>
                <h2 class="h1">Tambahan sesuai kebutuhan</h2>
            </div>
            <div class="grid grid-4">
                <article class="card card--pad stack gap-3">
                    <span class="icon-box icon-box--accent"><x-icon name="globe" /></span>
                    <h3 class="h4">Domain sendiri</h3>
                    <p class="small muted">toko.usahakamu.id</p>
                    <span class="semibold">Rp 50.000 / bulan</span>
                </article>
                <article class="card card--pad stack gap-3">
                    <span class="icon-box icon-box--accent"><x-icon name="chat" /></span>
                    <h3 class="h4">Nomor WhatsApp sendiri</h3>
                    <p class="small muted">Notifikasi dari nomor usaha</p>
                    <span class="semibold">Rp 75.000 / bulan</span>
                </article>
                <article class="card card--pad stack gap-3">
                    <span class="icon-box icon-box--accent"><x-icon name="users" /></span>
                    <h3 class="h4">Anggota tim tambahan</h3>
                    <p class="small muted">Per orang</p>
                    <span class="semibold">Rp 25.000 / bulan</span>
                </article>
                <article class="card card--pad stack gap-3">
                    <span class="icon-box icon-box--accent"><x-icon name="sparkle" /></span>
                    <h3 class="h4">Setup penuh oleh tim</h3>
                    <p class="small muted">Input produk &amp; migrasi data</p>
                    <span class="semibold">Rp 500.000 sekali</span>
                </article>
            </div>
        </div>
    </section>
    <section class="section section--alt">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">FAQ</span>
                <h2 class="h1">Soal biaya, biar jelas dari awal</h2>
            </div>
            <div class="faq">
                <details open>
                    <summary>Saya bukan orang IT, bisa pakai?<x-icon name="plus" /></summary>
                    <p>Bisa. Kalau kamu bisa pakai WhatsApp dan Excel, kamu bisa pakai Prapesan. Tim kami bantu setup di awal, termasuk memindahkan data dari spreadsheet.</p>
                </details>
                <details>
                    <summary>Usaha saya kuliner, bukan fashion. Cocok?<x-icon name="plus" /></summary>
                    <p>Cocok. Varian bisa berupa ukuran &amp; warna, rasa &amp; isi paket, atau tanggal kirim. Selama usahamu terima pesanan dulu lalu produksi, Prapesan bisa dipakai.</p>
                </details>
                <details>
                    <summary>Bagaimana reseller membayar DP dan pelunasan?<x-icon name="plus" /></summary>
                    <p>Lewat Virtual Account atau QRIS. Status lunas tercatat otomatis, pengingat pelunasan dikirim lewat WhatsApp. Transfer manual tetap bisa dicatat.</p>
                </details>
                <details>
                    <summary>Apakah data usaha saya aman dan terpisah?<x-icon name="plus" /></summary>
                    <p>Ya. Setiap toko punya data sendiri yang terisolasi, dan akses tim diatur per peran (Owner, Admin, Gudang).</p>
                </details>
                <details>
                    <summary>Apa yang terjadi setelah uji coba 14 hari?<x-icon name="plus" /></summary>
                    <p>Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.</p>
                </details>
            </div>
        </div>
    </section>
</x-layouts.site>
