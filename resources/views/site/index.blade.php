<x-layouts.site title="Sistem pre order untuk UMKM">
    <section class="hero lp-hero">
        <div class="container hero__grid">
            <div class="stack gap-6">
                <span class="eyebrow">Untuk UMKM yang jualan sistem pre order</span>
                <h1 class="display">Jualan PO jadi rapi: pesanan, tagihan, dan rekap <span class="mark">beres sendiri</span></h1>
                <p class="lead">Ganti chat WhatsApp, Google Form, dan spreadsheet dengan satu sistem. Harga otomatis untuk agen dan reseller, tagihan DP sampai pelunasan, sampai rekap produksi yang siap dikirim ke vendor.</p>
                <div class="row wrap gap-3">
                    <a class="btn btn--primary btn--lg" href="{{ route('register') }}"><span>Coba gratis 14 hari</span><x-icon name="arrowR" size="sm" /></a>
                    <a class="btn btn--secondary btn--lg" href="{{ route('app.dashboard') }}"><span>Lihat demo interaktif</span></a>
                </div>
                <ul class="lp-ticks">
                    <li><x-icon name="check" size="sm" />Tanpa kartu kredit</li>
                    <li><x-icon name="check" size="sm" />Setup 15 menit</li>
                    <li><x-icon name="check" size="sm" />Bisa dari HP</li>
                </ul>
            </div>
            <div class="hero__visual" aria-hidden="true">
                <img class="lp-hero__art" src="/assets/img/3d/hero.webp" alt="" width="1400" height="1150" fetchpriority="high">
                <div class="glass float lp-hero__po">
                    <span class="xs muted">PO Lebaran · Batch 2</span>
                    <span class="lp-hero__num num">832<small> / 1.000 pcs</small></span>
                    <div class="progress">
                        <div class="progress__bar" style="width:83.2%"></div>
                    </div>
                </div>
                <div class="glass float row gap-3 lp-hero__dp">
                    <span class="icon-box icon-box--dark icon-box--sm"><x-icon name="check" size="sm" /></span>
                    <span class="stack">
                        <span class="small semibold">DP diterima otomatis</span>
                        <span class="xs muted">Rp 1.250.000 · QRIS</span>
                    </span>
                </div>
                <div class="glass float row gap-3 lp-hero__rekap">
                    <span class="icon-box icon-box--sm"><x-icon name="download" size="sm" /></span>
                    <span class="small semibold">Rekap produksi siap diunduh</span>
                </div>
            </div>
        </div>
    </section>
    <section class="lp-logos">
        <div class="container stack gap-5">
            <span class="small muted t-center">Contoh UMKM yang cocok memakai Prapesan (ilustrasi)</span>
            <div class="logos w-full">
                <span>Nurra Label</span>
                <span>Dapur Bu Ratna</span>
                <span>Kopi Lereng</span>
                <span>Glow Lokal</span>
                <span>Anyaman Sasak</span>
            </div>
        </div>
    </section>
    <section class="section lp-dash">
        <div class="container">
            <div class="section-head">
                <h2 class="h1">Seluruh PO terlihat dalam satu layar</h2>
                <p class="lead">Uang masuk, kuota, dan tagihan yang belum dibayar, langsung dari pesanan yang masuk.</p>
            </div>
            <div class="lp-stage" aria-hidden="true">
                <div class="mock">
                    <div class="mock__side">
                        <span class="logo mock__logo">
                            <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#1F5EFF"/><path d="M11 25V9h6.2a5 5 0 0 1 0 10H11" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22.5" cy="23.5" r="3.4" fill="#A9CBFF"/></svg>
                            <span>prapesan</span>
                        </span>
                        <span class="mock__nav is-on"><x-icon name="home" size="sm" />Beranda</span>
                        <span class="mock__nav"><x-icon name="calendar" size="sm" />Sesi PO</span>
                        <span class="mock__nav"><x-icon name="cart" size="sm" />Pesanan</span>
                        <span class="mock__nav"><x-icon name="wallet" size="sm" />Tagihan</span>
                        <span class="mock__nav"><x-icon name="package" size="sm" />Produk</span>
                        <span class="mock__nav"><x-icon name="users" size="sm" />Mitra</span>
                        <span class="mock__nav"><x-icon name="layers" size="sm" />Rekap produksi</span>
                    </div>
                    <div class="mock__main">
                        <div class="row between gap-3">
                            <span class="h4">Beranda</span>
                            <span class="badge badge--success">PO Lebaran · Batch 2 dibuka</span>
                        </div>
                        <div class="mock__stats">
                            <div class="mock__tile"><span class="xs muted">Omzet bulan ini</span><span class="stat__value">Rp 184,2 jt</span></div>
                            <div class="mock__tile"><span class="xs muted">DP masuk</span><span class="stat__value">Rp 96,5 jt</span></div>
                            <div class="mock__tile"><span class="xs muted">Mitra aktif</span><span class="stat__value">63</span></div>
                        </div>
                        <div class="mock__tile mock__chart">
                            <span class="small semibold">Omzet per minggu</span>
                            <div class="mock__bars">
                                <span class=""><i style="height:40.909090909090914%"></i></span>
                                <span class=""><i style="height:54.54545454545454%"></i></span>
                                <span class=""><i style="height:47.72727272727273%"></i></span>
                                <span class=""><i style="height:65.9090909090909%"></i></span>
                                <span class=""><i style="height:77.27272727272727%"></i></span>
                                <span class=""><i style="height:86.36363636363636%"></i></span>
                                <span class=""><i style="height:81.81818181818183%"></i></span>
                                <span class="is-on"><i style="height:93.18181818181817%"></i></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card lp-stage__mitra">
                    <span class="small semibold">Mitra teratas</span>
                    <div class="row gap-3">
                        <span class="avatar">TZ</span>
                        <span class="stack grow gap-1">
                            <span class="row between"><span class="small semibold">Toko Zahwa</span><span class="xs muted">Distributor</span></span>
                            <span class="progress"><span class="progress__bar" style="display:block;width:92%"></span></span>
                        </span>
                    </div>
                    <div class="row gap-3">
                        <span class="avatar">AH</span>
                        <span class="stack grow gap-1">
                            <span class="row between"><span class="small semibold">Annisa Hijab</span><span class="xs muted">Agen</span></span>
                            <span class="progress"><span class="progress__bar" style="display:block;width:58%"></span></span>
                        </span>
                    </div>
                    <div class="row gap-3">
                        <span class="avatar">NC</span>
                        <span class="stack grow gap-1">
                            <span class="row between">
                                <span class="small semibold">Nisa Collection</span>
                                <span class="xs muted">Reseller</span>
                            </span>
                            <span class="progress"><span class="progress__bar" style="display:block;width:34%"></span></span>
                        </span>
                    </div>
                </div>
                <div class="card lp-stage__tutup">
                    <span class="xs muted">PO tutup dalam</span>
                    <span class="lp-stage__hari">4 hari</span>
                    <span class="xs muted">Kuota terisi 83%</span>
                </div>
            </div>
        </div>
    </section>
    <section class="section lp-steps">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Cara kerja</span>
                <h2 class="h1">Satu siklus PO dalam 4 langkah</h2>
                <p class="lead">Dari buka PO sampai barang dikirim, tanpa satu pun spreadsheet.</p>
            </div>
            <ol class="grid grid-4 lp-steps__list">
                <li class="card lp-step">
                    <img src="/assets/img/3d/tag.webp" alt="" width="600" height="600" loading="lazy">
                    <span class="lp-step__no num">01</span>
                    <h3 class="h4">Atur produk &amp; harga level</h3>
                    <p class="small muted">Input sekali, harga agen sampai eceran terhitung otomatis.</p>
                </li>
                <li class="card lp-step">
                    <img src="/assets/img/3d/calendar.webp" alt="" width="600" height="600" loading="lazy">
                    <span class="lp-step__no num">02</span>
                    <h3 class="h4">Buka PO &amp; bagikan link</h3>
                    <p class="small muted">Jadwal buka-tutup otomatis dan kuota per produk.</p>
                </li>
                <li class="card lp-step">
                    <img src="/assets/img/3d/wallet.webp" alt="" width="600" height="600" loading="lazy">
                    <span class="lp-step__no num">03</span>
                    <h3 class="h4">Reseller pesan &amp; bayar DP</h3>
                    <p class="small muted">Bayar lewat VA atau QRIS, status lunas tercatat sendiri.</p>
                </li>
                <li class="card lp-step">
                    <img src="/assets/img/3d/clipboard.webp" alt="" width="600" height="600" loading="lazy">
                    <span class="lp-step__no num">04</span>
                    <h3 class="h4">Unduh rekap produksi</h3>
                    <p class="small muted">Jumlah per varian siap dikirim ke vendor, Excel atau PDF.</p>
                </li>
            </ol>
        </div>
    </section>
    <section class="section lp-roles">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Fitur</span>
                <h2 class="h1">Satu sistem untuk owner, tim, dan reseller</h2>
                <p class="lead">Setiap orang melihat yang ia butuhkan, dari data yang sama.</p>
            </div>
        </div>
        <div class="lp-board" aria-hidden="true">
            <div class="lp-board__plane">
                <div class="lp-board__col">
                    <span class="row between">
                        <span class="small semibold">Menunggu DP</span>
                        <span class="badge badge--plain badge--warning">2</span>
                    </span>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">BM</span>
                            <span class="stack"><span class="small semibold">Butik Mawar</span><span class="xs muted">Reseller</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">18 pcs</span></span>
                    </div>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">HS</span>
                            <span class="stack"><span class="small semibold">Hanifa Shop</span><span class="xs muted">Reseller</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">12 pcs</span></span>
                    </div>
                </div>
                <div class="lp-board__col">
                    <span class="row between">
                        <span class="small semibold">DP lunas</span>
                        <span class="badge badge--plain badge--info">3</span>
                    </span>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">NC</span>
                            <span class="stack"><span class="small semibold">Nisa Collection</span><span class="xs muted">Reseller</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">10 pcs</span></span>
                    </div>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">AH</span>
                            <span class="stack"><span class="small semibold">Annisa Hijab</span><span class="xs muted">Agen</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">36 pcs</span></span>
                    </div>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">LS</span>
                            <span class="stack"><span class="small semibold">Laila Store</span><span class="xs muted">Reseller</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">8 pcs</span></span>
                    </div>
                </div>
                <div class="lp-board__col">
                    <span class="row between">
                        <span class="small semibold">Diproduksi</span>
                        <span class="badge badge--plain badge--primary">2</span>
                    </span>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">TZ</span>
                            <span class="stack"><span class="small semibold">Toko Zahwa</span><span class="xs muted">Distributor</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">120 pcs</span></span>
                    </div>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">RG</span>
                            <span class="stack"><span class="small semibold">Rumah Gamis Ummi</span><span class="xs muted">Agen</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">42 pcs</span></span>
                    </div>
                </div>
                <div class="lp-board__col">
                    <span class="row between">
                        <span class="small semibold">Dikirim</span>
                        <span class="badge badge--plain badge--success">2</span>
                    </span>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">FO</span>
                            <span class="stack"><span class="small semibold">Fitri Outfit</span><span class="xs muted">Member</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">2 pcs</span></span>
                    </div>
                    <div class="lp-board__card">
                        <span class="row gap-3">
                            <span class="avatar">AH</span>
                            <span class="stack"><span class="small semibold">Annisa Hijab</span><span class="xs muted">Agen</span></span>
                        </span>
                        <span class="row between"><span class="xs muted">Gamis Alesha</span><span class="xs semibold num">30 pcs</span></span>
                    </div>
                </div>
            </div>
        </div>
        <div class="container">
            <div class="grid grid-3 lp-roles__list">
                <article class="stack gap-4">
                    <span class="icon-box icon-box--dark"><x-icon name="chart" /></span>
                    <div class="stack gap-2">
                        <h3 class="h3">Owner UMKM</h3>
                        <p class="muted">Tahu uang masuk dan jumlah produksi tanpa tanya admin.</p>
                    </div>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Ringkasan omzet &amp; DP per PO</span></li>
                        <li><x-icon name="check" size="sm" /><span>Laporan per reseller dan produk</span></li>
                        <li><x-icon name="check" size="sm" /><span>Tagihan jatuh tempo terpantau</span></li>
                        <li><x-icon name="check" size="sm" /><span>Pantau dari HP</span></li>
                    </ul>
                </article>
                <article class="stack gap-4">
                    <span class="icon-box icon-box--dark"><x-icon name="layers" /></span>
                    <div class="stack gap-2">
                        <h3 class="h3">Admin &amp; tim</h3>
                        <p class="muted">Rekap harian selesai dalam hitungan menit.</p>
                    </div>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Import produk &amp; harga dari Excel</span></li>
                        <li><x-icon name="check" size="sm" /><span>Harga khusus per reseller</span></li>
                        <li><x-icon name="check" size="sm" /><span>Konfirmasi pembayaran satu klik</span></li>
                        <li><x-icon name="check" size="sm" /><span>Riwayat perubahan harga</span></li>
                    </ul>
                </article>
                <article class="stack gap-4">
                    <span class="icon-box icon-box--dark"><x-icon name="cart" /></span>
                    <div class="stack gap-2">
                        <h3 class="h3">Agen &amp; reseller</h3>
                        <p class="muted">Pesan dan bayar dari HP, tanpa kirim bukti transfer.</p>
                    </div>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Katalog dengan harga levelnya</span></li>
                        <li><x-icon name="check" size="sm" /><span>Bayar DP via VA atau QRIS</span></li>
                        <li><x-icon name="check" size="sm" /><span>Cek status pesanan &amp; tagihan</span></li>
                        <li><x-icon name="check" size="sm" /><span>Pasang di layar HP (PWA)</span></li>
                    </ul>
                </article>
            </div>
        </div>
    </section>
    <section class="section lp-portal">
        <div class="container lp-split">
            <div class="lp-portal__art" aria-hidden="true">
                <img src="/assets/img/3d/phone.webp" alt="" width="1000" height="1000" loading="lazy">
                <div class="glass lp-portal__price">
                    <img class="thumb" src="/assets/img/produk/gamis-alesha.webp" alt="" width="640" height="640" loading="lazy">
                    <span class="stack"><span class="small semibold">Gamis Alesha</span><span class="xs muted">Harga Reseller</span></span>
                    <span class="price">Rp 215.000</span>
                </div>
                <div class="glass row gap-3 lp-portal__paid">
                    <span class="icon-box icon-box--success icon-box--sm"><x-icon name="check" size="sm" /></span>
                    <span class="small semibold">DP lunas via QRIS</span>
                </div>
            </div>
            <div class="stack gap-6">
                <h2 class="h1">Reseller buka link, lihat harganya sendiri, lalu pesan</h2>
                <p class="lead">Portal toko dibuat untuk layar HP. Tiap mitra masuk dengan level masing-masing, jadi harga distributor, agen, dan reseller tidak pernah tertukar.</p>
                <ul class="feature-list">
                    <li><x-icon name="check" size="sm" /><span>Katalog dengan harga levelnya</span></li>
                    <li><x-icon name="check" size="sm" /><span>Bayar DP via VA atau QRIS</span></li>
                    <li><x-icon name="check" size="sm" /><span>Cek status pesanan &amp; tagihan</span></li>
                </ul>
                <div class="row wrap gap-3">
                    <a class="btn btn--primary btn--lg" href="{{ route('toko.catalog') }}"><span>Buka contoh toko</span></a>
                    <a class="btn btn--secondary btn--lg" href="{{ route('fitur') }}"><span>Semua fitur</span></a>
                </div>
            </div>
        </div>
    </section>
    <section class="section lp-compare">
        <div class="container">
            <h2 class="lp-statement">Dari chat berantakan ke data yang rapi: <b>pesanan, harga, dan DP</b> tercatat di satu tempat, lalu <b>rekap produksi</b> tinggal diunduh.</h2>
            <div class="grid grid-2">
                <div class="lp-compare__old stack gap-5">
                    <h3 class="h3 muted">Tanpa Prapesan</h3>
                    <ul class="feature-list feature-list--bad">
                        <li><x-icon name="x" size="sm" /><span>Pesanan masuk dari 5 grup WhatsApp</span></li>
                        <li><x-icon name="x" size="sm" /><span>Harga reseller dan agen dihitung manual</span></li>
                        <li><x-icon name="x" size="sm" /><span>Cek mutasi bank satu per satu untuk DP</span></li>
                        <li><x-icon name="x" size="sm" /><span>Rekap produksi pakai Excel semalaman</span></li>
                        <li><x-icon name="x" size="sm" /><span>Reseller tanya status pesanan terus-menerus</span></li>
                    </ul>
                </div>
                <div class="card card--raised lp-compare__new stack gap-5">
                    <h3 class="h3">Dengan Prapesan</h3>
                    <ul class="feature-list">
                        <li><x-icon name="check" size="sm" /><span>Semua pesanan masuk dari satu link katalog</span></li>
                        <li><x-icon name="check" size="sm" /><span>Harga otomatis sesuai level mitra</span></li>
                        <li><x-icon name="check" size="sm" /><span>DP via VA/QRIS tercatat lunas sendiri</span></li>
                        <li><x-icon name="check" size="sm" /><span>Rekap per varian siap begitu PO tutup</span></li>
                        <li><x-icon name="check" size="sm" /><span>Reseller cek status sendiri dari HP</span></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    <section class="section">
        <div class="container lp-split">
            <div class="stack gap-6">
                <span class="eyebrow">Rekap produksi</span>
                <h2 class="h1">Dari pesanan ke vendor tanpa hitung manual</h2>
                <p class="lead">Begitu PO tutup, Prapesan menjumlahkan semua pesanan yang DP-nya lunas per produk dan varian: ukuran, warna, rasa, atau isi paket.</p>
                <div class="row start gap-4">
                    <span class="icon-box"><x-icon name="download" /></span>
                    <div>
                        <h3 class="h4">Ekspor Excel &amp; PDF</h3>
                        <p class="small muted">Siap kirim ke penjahit, dapur produksi, atau maklon.</p>
                    </div>
                </div>
                <div class="row start gap-4">
                    <span class="icon-box"><x-icon name="shield" /></span>
                    <div>
                        <h3 class="h4">Hanya pesanan yang sah</h3>
                        <p class="small muted">Pesanan tanpa DP tidak ikut dihitung produksi.</p>
                    </div>
                </div>
                <div class="row start gap-4">
                    <span class="icon-box"><x-icon name="clock" /></span>
                    <div>
                        <h3 class="h4">PO tutup otomatis</h3>
                        <p class="small muted">Tidak ada pesanan susulan yang bikin rekap berubah.</p>
                    </div>
                </div>
            </div>
            <div class="lp-rekap">
                <div class="card card--raised" style="padding:24px">
                    <div class="row between wrap gap-3">
                        <div>
                            <h3 class="h4">Rekap produksi</h3>
                            <span class="xs muted">PO Lebaran · Batch 2 · per 12 Mar 23.59</span>
                        </div>
                        <button data-act="export" data-scope="card" data-file="contoh-rekap-produksi" class="btn btn--secondary btn--sm" type="button">
                            <x-icon name="download" size="sm" />
                            <span>Ekspor Excel</span>
                        </button>
                    </div>
                    <p class="small semibold mt-4">Gamis Alesha</p>
                    <div class="table-wrap mt-2">
                        <table class="table table--grid table--compact">
                            <thead>
                                <tr>
                                    <th>Warna</th>
                                    <th>S</th>
                                    <th>M</th>
                                    <th>L</th>
                                    <th>XL</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><span class="row gap-2"><i style="width:12px;height:12px;border-radius:4px;background:#C98C9A"></i>Dusty Rose</span></td>
                                    <td class="num">24</td>
                                    <td class="num">56</td>
                                    <td class="num">41</td>
                                    <td class="num">30</td>
                                    <td class="num strong">151</td>
                                </tr>
                                <tr>
                                    <td><span class="row gap-2"><i style="width:12px;height:12px;border-radius:4px;background:#9DB09A"></i>Sage</span></td>
                                    <td class="num">18</td>
                                    <td class="num">40</td>
                                    <td class="num">44</td>
                                    <td class="num">22</td>
                                    <td class="num strong">124</td>
                                </tr>
                                <tr>
                                    <td><span class="row gap-2"><i style="width:12px;height:12px;border-radius:4px;background:#2F3B5C"></i>Navy</span></td>
                                    <td class="num">12</td>
                                    <td class="num">31</td>
                                    <td class="num">35</td>
                                    <td class="num">19</td>
                                    <td class="num strong">97</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="section section--alt" id="untuk-siapa">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Untuk siapa</span>
                <h2 class="h1">Satu sistem untuk berbagai UMKM yang jualan PO</h2>
                <p class="lead">Selama usahamu terima pesanan dulu, produksi kemudian, Prapesan bisa dipakai.</p>
            </div>
            <div class="grid grid-4 keep-2">
                <article class="product-card">
                    <div class="product-card__img"><img src="/assets/img/produk/gamis-alesha.webp" alt="Ilustrasi produk Fashion &amp; hijab" loading="lazy" width="640" height="640"></div>
                    <div class="product-card__body gap-2" style="padding:16px 16px 20px">
                        <h3 class="h4">Fashion &amp; hijab</h3>
                        <p class="small muted">PO koleksi Lebaran, restock per warna &amp; ukuran.</p>
                    </div>
                </article>
                <article class="product-card">
                    <div class="product-card__img"><img src="/assets/img/produk/hampers-nastar.webp" alt="Ilustrasi produk Kuliner &amp; hampers" loading="lazy" width="640" height="640"></div>
                    <div class="product-card__body gap-2" style="padding:16px 16px 20px">
                        <h3 class="h4">Kuliner &amp; hampers</h3>
                        <p class="small muted">PO kue kering, hampers, dan katering per tanggal kirim.</p>
                    </div>
                </article>
                <article class="product-card">
                    <div class="product-card__img"><img src="/assets/img/produk/serum-glow.webp" alt="Ilustrasi produk Skincare &amp; kosmetik" loading="lazy" width="640" height="640"></div>
                    <div class="product-card__body gap-2" style="padding:16px 16px 20px">
                        <h3 class="h4">Skincare &amp; kosmetik</h3>
                        <p class="small muted">Pre order batch produksi untuk agen &amp; reseller.</p>
                    </div>
                </article>
                <article class="product-card">
                    <div class="product-card__img"><img src="/assets/img/produk/tas-anyaman.webp" alt="Ilustrasi produk Kerajinan &amp; kreatif" loading="lazy" width="640" height="640"></div>
                    <div class="product-card__body gap-2" style="padding:16px 16px 20px">
                        <h3 class="h4">Kerajinan &amp; kreatif</h3>
                        <p class="small muted">Pesanan custom &amp; produksi per gelombang.</p>
                    </div>
                </article>
            </div>
        </div>
    </section>
    <section class="section" id="harga">
        <div class="container">
            <div class="section-head">
                <span class="eyebrow">Harga</span>
                <h2 class="h1">Mulai gratis, bayar sesuai omzet</h2>
                <p class="lead">Uji coba gratis 14 hari di semua paket. Ada batas atasnya, jadi tagihan nggak pernah bikin kaget.</p>
            </div>
            <div class="grid grid-3" style="align-items:stretch">
                <article class="card plan">
                    <div class="row between">
                        <h3 class="h3">Mulai</h3>
                    </div>
                    <p class="small muted">UMKM yang baru mulai merapikan PO dari chat dan form.</p>
                    <div class="stack gap-2">
                        <span class="plan__price">Gratis</span>
                        <span class="xs muted">1% omzet, maks. Rp 99.000/bulan</span>
                    </div>
                    <a class="btn btn--block btn--secondary" href="{{ route('register') }}"><span>Mulai gratis</span></a>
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
                        <span class="badge badge--gold badge--plain">Paling cocok untuk UMKM</span>
                    </div>
                    <p class="small muted">UMKM dengan PO rutin dan jaringan reseller.</p>
                    <div class="stack gap-2">
                        <span class="plan__price">Rp 249.000</span>
                        <span class="xs muted">+ 0,3% omzet, maks. Rp 749.000/bulan</span>
                    </div>
                    <a class="btn btn--block btn--primary" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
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
                        <span class="xs muted">+ 1% omzet, maks. Rp 249.000/bulan</span>
                    </div>
                    <a class="btn btn--block btn--secondary" href="{{ route('register') }}"><span>Pilih Jaringan</span></a>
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
                        <div class="row between semibold wrap gap-2">
                            <label for="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                            <span class="num" data-calc-omzet>Rp 50.000.000</span>
                        </div>
                        <input class="range" id="calc-omzet" type="range" min="5" max="250" step="5" aria-label="Omzet per bulan dalam juta rupiah" value="50">
                        <div class="row between xs subtle"><span>Rp 5 jt</span><span>Rp 250 jt</span></div>
                    </div>
                    <div class="stack gap-1 lp-calc__out">
                        <span class="xs muted">Estimasi paket Usaha</span>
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
                <h2 class="h1">Lebih sedikit rekap, lebih banyak jualan</h2>
                <p class="lead">Kutipan ilustrasi untuk desain; ganti dengan testimoni UMKM pilot.</p>
            </div>
            <div class="grid grid-3">
                <figure class="card card--pad stack gap-6 between">
                    <blockquote class="lp-quote">“Dulu rekap PO Lebaran makan tiga hari. Sekarang begitu PO tutup, rekap tinggal diunduh.”</blockquote>
                    <figcaption class="row gap-3">
                        <img class="thumb" src="/assets/img/produk/gamis-alesha.webp" alt="" loading="lazy" width="640" height="640">
                        <div>
                            <div class="semibold">Rina A.</div>
                            <div class="xs muted">Nurra Label · hijab &amp; gamis</div>
                        </div>
                    </figcaption>
                </figure>
                <figure class="card card--pad stack gap-6 between">
                    <blockquote class="lp-quote">“Order hampers dari 40 reseller dulu numpuk di chat. Sekarang semua masuk satu tempat, DP-nya langsung tercatat.”</blockquote>
                    <figcaption class="row gap-3">
                        <img class="thumb" src="/assets/img/produk/hampers-nastar.webp" alt="" loading="lazy" width="640" height="640">
                        <div>
                            <div class="semibold">Bu Ratna</div>
                            <div class="xs muted">Dapur Bu Ratna · kue &amp; hampers</div>
                        </div>
                    </figcaption>
                </figure>
                <figure class="card card--pad stack gap-6 between">
                    <blockquote class="lp-quote">“Harga agen dan reseller langsung beda sendiri. Nggak ada lagi salah kirim invoice.”</blockquote>
                    <figcaption class="row gap-3">
                        <img class="thumb" src="/assets/img/produk/serum-glow.webp" alt="" loading="lazy" width="640" height="640">
                        <div>
                            <div class="semibold">Fajar M.</div>
                            <div class="xs muted">Glow Lokal · skincare</div>
                        </div>
                    </figcaption>
                </figure>
            </div>
        </div>
    </section>
    <section class="section" id="faq">
        <div class="container lp-faq">
            <div class="section-head section-head--left">
                <h2 class="h1">Pertanyaan yang sering muncul</h2>
                <p class="lead">Belum terjawab? Lihat <a class="lp-link" href="{{ route('bantuan') }}">pusat bantuan</a>.</p>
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
    <section class="lp-cta">
        <div class="container">
            <div class="cta-band lp-cta__band">
                <img src="/assets/img/3d/cta.webp" alt="" width="1200" height="1000" loading="lazy">
                <div class="stack gap-5 lp-cta__copy">
                    <h2 class="h1">Siap buka PO berikutnya tanpa ribet?</h2>
                    <p class="lead">Coba gratis 14 hari, atau ngobrol dulu dengan tim kami. Setup dibantu sampai jalan.</p>
                    <div class="row wrap gap-3">
                        <a class="btn btn--primary btn--lg" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
                        <a data-act="wa" class="btn btn--secondary btn--lg" href="#">
                            <x-icon name="chat" size="sm" />
                            <span>Konsultasi via WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</x-layouts.site>
