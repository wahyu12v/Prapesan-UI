<x-layouts.site title="Sistem pre order untuk UMKM">
    <section class="hero lp-hero">
        <div class="container">
            <div class="lp-hero__copy">
                <h1 class="display">Buka PO, bagikan link, rekapnya jadi sendiri</h1>
                <p class="lead">Reseller memesan dan membayar DP dari HP, dengan harga sesuai levelnya. Kamu tinggal kirim jumlah per warna dan ukuran ke vendor.</p>
                <div class="row wrap gap-3 lp-hero__cta">
                    <a class="btn lp-btn-light btn--lg" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
                    <a class="btn lp-btn-line btn--lg" href="{{ route('app.dashboard') }}"><span>Lihat demo</span></a>
                </div>
                <p class="small lp-hero__note">Tanpa kartu kredit. Bisa dijalankan dari HP.</p>
            </div>
            <img class="lp-hero__obj lp-hero__obj--l" src="/assets/img/3d/calendar.webp" alt="" width="600" height="600">
            <img class="lp-hero__obj lp-hero__obj--r" src="/assets/img/3d/tag.webp" alt="" width="600" height="600">
            <div class="lp-hero__stage">
                <img class="lp-hero__shot" src="/assets/img/layar/dashboard.webp" alt="Dashboard Prapesan: omzet, DP masuk, tagihan jatuh tempo, dan PO yang sedang berjalan" width="2040" height="1275" fetchpriority="high">
                <img class="lp-hero__phone" src="/assets/img/layar/toko.webp" alt="Halaman toko di HP reseller: PO Lebaran Batch 2 dengan hitung mundur dan katalog" width="585" height="1200">
            </div>
        </div>
    </section>

    <section class="section lp-chat">
        <div class="container">
            <div class="section-head">
                <h2 class="h1">Chat yang bolak&#8209;balik, berubah jadi satu pesanan yang jelas</h2>
                <p class="lead">Mitra memilih sendiri warna, ukuran, dan jumlahnya. Harga dan DP sudah terhitung sebelum pesanan masuk ke kamu.</p>
            </div>
            <div class="lp-chat__grid">
                <figure>
                    <figcaption class="semibold">Lewat WhatsApp</figcaption>
                    <ul class="lp-bubbles">
                        <li>Kak gamis alesha sage M masih ada? mau 3</li>
                        <li>eh jadi 4 ya kak</li>
                        <li class="is-me">Oke kak, reseller ya? sebentar aku hitung dulu</li>
                        <li>DP nya berapa kak</li>
                        <li>udah tf ya, tolong dicek 🙏</li>
                        <li class="is-me">Atas nama siapa ya kak? belum ketemu di mutasi</li>
                    </ul>
                </figure>
                <span class="lp-chat__arrow" aria-hidden="true"><x-icon name="arrowR" /></span>
                <figure>
                    <figcaption class="semibold">Lewat Prapesan</figcaption>
                    <div class="card lp-order">
                        <div class="row between gap-3">
                            <span class="row gap-3">
                                <span class="avatar" aria-hidden="true">NC</span>
                                <span class="stack"><b class="semibold">Nisa Collection</b><span class="small muted">Reseller</span></span>
                            </span>
                            <span class="badge badge--success">DP lunas</span>
                        </div>
                        <div class="row gap-4 lp-order__item">
                            <img class="thumb" src="/assets/img/produk/gamis-alesha.webp" alt="" width="640" height="640" loading="lazy">
                            <span class="stack grow"><b class="semibold">Gamis Alesha</b><span class="small muted">Sage, ukuran M, 4 pcs</span></span>
                            <span class="num semibold">Rp 860.000</span>
                        </div>
                        <dl class="lp-order__sum">
                            <div><dt>Harga reseller</dt><dd class="num">Rp 215.000 / pcs</dd></div>
                            <div><dt>DP 50% lewat QRIS</dt><dd class="num">Rp 430.000</dd></div>
                            <div><dt>Sisa pelunasan</dt><dd class="num">Rp 430.000</dd></div>
                        </dl>
                    </div>
                </figure>
            </div>
        </div>
    </section>

    <section class="section lp-flow" id="cara-kerja">
        <div class="container">
            <div class="section-head section-head--left">
                <h2 class="h1">Satu putaran PO, empat langkah</h2>
                <p class="lead">Pilih langkahnya untuk melihat halaman aslinya.</p>
            </div>
            <div class="lp-flow__grid" data-tabs>
                <div class="lp-flow__tabs" role="tablist" aria-label="Langkah kerja" aria-orientation="vertical">
                    <button class="lp-step" role="tab" type="button" id="langkah-t0" aria-controls="langkah-p0" aria-selected="true">
                        <span class="lp-step__no">1</span>
                        <span class="lp-step__copy"><b>Atur produk dan harga level</b><span>Isi harga eceran sekali. Potongan untuk reseller, agen, dan distributor mengikuti level masing-masing.</span></span>
                    </button>
                    <button class="lp-step" role="tab" type="button" id="langkah-t1" aria-controls="langkah-p1" aria-selected="false" tabindex="-1">
                        <span class="lp-step__no">2</span>
                        <span class="lp-step__copy"><b>Buka PO, bagikan satu link</b><span>Tentukan tanggal buka, tanggal tutup, dan kuota tiap produk. Mitra memesan dari link yang sama.</span></span>
                    </button>
                    <button class="lp-step" role="tab" type="button" id="langkah-t2" aria-controls="langkah-p2" aria-selected="false" tabindex="-1">
                        <span class="lp-step__no">3</span>
                        <span class="lp-step__copy"><b>Mitra pesan dan bayar DP</b><span>Setiap pesanan langsung punya tagihan DP dan pelunasan. Yang belum bayar kelihatan di satu daftar.</span></span>
                    </button>
                    <button class="lp-step" role="tab" type="button" id="langkah-t3" aria-controls="langkah-p3" aria-selected="false" tabindex="-1">
                        <span class="lp-step__no">4</span>
                        <span class="lp-step__copy"><b>Unduh rekap produksi</b><span>Pesanan yang DP-nya lunas dijumlahkan per warna dan ukuran, siap dikirim ke penjahit atau vendor.</span></span>
                    </button>
                </div>
                <div class="lp-flow__stage">
                    <div role="tabpanel" id="langkah-p0" aria-labelledby="langkah-t0">
                        <img src="/assets/img/layar/level-harga.webp" alt="Halaman level harga: potongan per level dan pratinjau harga Gamis Alesha" width="1611" height="1007" loading="lazy">
                    </div>
                    <div role="tabpanel" id="langkah-p1" aria-labelledby="langkah-t1" hidden>
                        <img src="/assets/img/layar/sesi-po.webp" alt="Halaman sesi PO Lebaran Batch 2: jumlah terpesan dan kuota tiap produk" width="1611" height="1007" loading="lazy">
                    </div>
                    <div role="tabpanel" id="langkah-p2" aria-labelledby="langkah-t2" hidden>
                        <img src="/assets/img/layar/tagihan.webp" alt="Halaman tagihan: daftar invoice DP dan pelunasan beserta statusnya" width="1611" height="1007" loading="lazy">
                    </div>
                    <div role="tabpanel" id="langkah-p3" aria-labelledby="langkah-t3" hidden>
                        <img src="/assets/img/layar/rekap.webp" alt="Halaman rekap produksi: jumlah Gamis Alesha per warna dan ukuran" width="1611" height="1007" loading="lazy">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="section">
        <div class="container">
            <div class="section-head">
                <h2 class="h1">Hitungan yang biasa bikin lembur, sudah beres</h2>
            </div>
            <div class="lp-bento">
                <article class="card lp-tile lp-tile--level">
                    <div class="stack gap-2">
                        <h3 class="h3">Harga tiap level tidak akan tertukar</h3>
                        <p class="muted">Mitra hanya melihat harganya sendiri begitu masuk. Harga khusus untuk mitra tertentu juga bisa.</p>
                    </div>
                    <ul class="lp-levels">
                        <li><span>Eceran</span><b class="num">Rp 239.000</b></li>
                        <li class="is-on"><span>Reseller</span><b class="num">Rp 215.000</b></li>
                        <li><span>Agen</span><b class="num">Rp 199.000</b></li>
                        <li><span>Distributor</span><b class="num">Rp 189.000</b></li>
                    </ul>
                </article>
                <article class="lp-tile lp-tile--blue">
                    <div class="stack gap-2">
                        <h3 class="h3">DP sampai pelunasan tercatat</h3>
                        <p>Bayar lewat VA, QRIS, atau transfer. Status tagihannya ikut berubah.</p>
                    </div>
                    <img src="/assets/img/3d/wallet.webp" alt="" width="600" height="600" loading="lazy">
                </article>
                <article class="card lp-tile lp-tile--kuota">
                    <div class="stack gap-2">
                        <h3 class="h3">Kuota kelihatan sambil jalan</h3>
                        <p class="muted">Kamu tahu produk mana yang hampir penuh sebelum telanjur menerima pesanan.</p>
                    </div>
                    <ul class="lp-kuota">
                        @foreach ([['Gamis Alesha', 690, 750], ['Set Zahwa', 642, 850], ["Khimar Syar'i Nadia", 475, 650]] as [$product, $sold, $quota])
                            <li>
                                <span class="row between"><span class="semibold">{{ $product }}</span><span class="small muted num">{{ $sold }} / {{ $quota }}</span></span>
                                <span class="progress"><span class="progress__bar" style="display:block;width:{{ round($sold / $quota * 100) }}%"></span></span>
                            </li>
                        @endforeach
                    </ul>
                </article>
                <article class="card lp-tile lp-tile--portal">
                    <div class="stack gap-4">
                        <div class="stack gap-2">
                            <h3 class="h3">Reseller cek pesanannya sendiri</h3>
                            <p class="muted">Katalog, tagihan, dan status pesanan ada di satu link yang nyaman dibuka dari HP.</p>
                        </div>
                        <div><a class="btn btn--secondary" href="{{ route('toko.catalog') }}"><span>Buka contoh toko</span></a></div>
                    </div>
                    <img src="/assets/img/3d/phone.webp" alt="" width="1000" height="1000" loading="lazy">
                </article>
            </div>
        </div>
    </section>

    <section class="section lp-who" id="untuk-siapa">
        <div class="container">
            <div class="section-head section-head--left">
                <h2 class="h1">Cocok untuk usaha yang terima pesanan dulu, produksi kemudian</h2>
            </div>
            <ul class="lp-who__list">
                <li>
                    <img src="/assets/img/produk/gamis-raya.webp" alt="" width="640" height="640" loading="lazy">
                    <h3 class="h4">Fashion &amp; hijab</h3>
                    <p class="muted">Koleksi Lebaran dan restock, dihitung per warna dan ukuran.</p>
                </li>
                <li>
                    <img src="/assets/img/produk/hampers-nastar.webp" alt="" width="640" height="640" loading="lazy">
                    <h3 class="h4">Kuliner &amp; hampers</h3>
                    <p class="muted">Kue kering dan katering, dikelompokkan per tanggal kirim.</p>
                </li>
                <li>
                    <img src="/assets/img/produk/serum-glow.webp" alt="" width="640" height="640" loading="lazy">
                    <h3 class="h4">Skincare &amp; kosmetik</h3>
                    <p class="muted">Produksi per batch untuk jaringan agen dan reseller.</p>
                </li>
                <li>
                    <img src="/assets/img/produk/tas-anyaman.webp" alt="" width="640" height="640" loading="lazy">
                    <h3 class="h4">Kerajinan</h3>
                    <p class="muted">Pesanan custom yang dikerjakan per gelombang.</p>
                </li>
            </ul>
        </div>
    </section>

    <section class="section" id="harga">
        <div class="container">
            <div class="section-head">
                <h2 class="h1">Mulai gratis, bayar sesuai omzet</h2>
                <p class="lead">Semua paket bisa dicoba 14 hari, dan biayanya punya batas atas.</p>
                <div class="mt-4"><x-billing-toggle /></div>
            </div>
            <x-plans />
        </div>
    </section>

    <section class="section" id="faq">
        <x-faq-section title="Pertanyaan yang sering muncul" :items="[
            'Saya bukan orang IT, bisa pakai?' => 'Bisa. Kalau kamu bisa pakai WhatsApp dan Excel, kamu bisa pakai Prapesan. Tim kami bantu setup di awal, termasuk memindahkan data dari spreadsheet.',
            'Usaha saya kuliner, bukan fashion. Cocok?' => 'Cocok. Varian bisa berupa ukuran & warna, rasa & isi paket, atau tanggal kirim. Selama usahamu terima pesanan dulu lalu produksi, Prapesan bisa dipakai.',
            'Bagaimana reseller membayar DP dan pelunasan?' => 'Lewat Virtual Account atau QRIS. Status lunas tercatat otomatis, pengingat pelunasan dikirim lewat WhatsApp. Transfer manual tetap bisa dicatat.',
            'Apakah data usaha saya aman dan terpisah?' => 'Ya. Setiap toko punya data sendiri yang terisolasi, dan akses tim diatur per peran (Owner, Admin, Gudang).',
            'Apa yang terjadi setelah uji coba 14 hari?' => 'Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.',
        ]" />
    </section>

    <section class="lp-end">
        <div class="container">
            <div class="lp-end__band">
                <div class="stack gap-5 lp-end__copy">
                    <h2 class="h1">PO berikutnya, coba tanpa rekap manual</h2>
                    <p class="lead">Gratis 14 hari. Kalau butuh dibantu menyiapkan produk dan harga, tim kami siap menemani.</p>
                    <div class="row wrap gap-3">
                        <a class="btn lp-btn-light btn--lg" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
                        <a data-act="wa" class="btn lp-btn-line btn--lg" href="#"><x-icon name="chat" size="sm" /><span>Tanya lewat WhatsApp</span></a>
                    </div>
                </div>
                <img src="/assets/img/3d/cta.webp" alt="" width="1200" height="1000" loading="lazy">
            </div>
        </div>
    </section>
</x-layouts.site>
