import Link from 'next/link';
import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Icon, { type IconName } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = { title: 'Sistem pre order untuk UMKM' };

const ART = '/assets/img/3d';
const PRODUK = '/assets/img/produk';

const LANGKAH = [
  ['tag', 'Atur produk & harga level', 'Input sekali, harga agen sampai eceran terhitung otomatis.'],
  ['calendar', 'Buka PO & bagikan link', 'Jadwal buka-tutup otomatis dan kuota per produk.'],
  ['wallet', 'Reseller pesan & bayar DP', 'Bayar lewat VA atau QRIS, status lunas tercatat sendiri.'],
  ['clipboard', 'Unduh rekap produksi', 'Jumlah per varian siap dikirim ke vendor, Excel atau PDF.'],
];

const PERAN: [IconName, string, string, string[]][] = [
  ['chart', 'Owner UMKM', 'Tahu uang masuk dan jumlah produksi tanpa tanya admin.', ['Ringkasan omzet & DP per PO', 'Laporan per reseller dan produk', 'Tagihan jatuh tempo terpantau', 'Pantau dari HP']],
  ['layers', 'Admin & tim', 'Rekap harian selesai dalam hitungan menit.', ['Import produk & harga dari Excel', 'Harga khusus per reseller', 'Konfirmasi pembayaran satu klik', 'Riwayat perubahan harga']],
  ['cart', 'Agen & reseller', 'Pesan dan bayar dari HP, tanpa kirim bukti transfer.', ['Katalog dengan harga levelnya', 'Bayar DP via VA atau QRIS', 'Cek status pesanan & tagihan', 'Pasang di layar HP (PWA)']],
];

const PAPAN: [string, string, [string, string, string, string][]][] = [
  ['Menunggu DP', 'warning', [['BM', 'Butik Mawar', 'Reseller', '18 pcs'], ['HS', 'Hanifa Shop', 'Reseller', '12 pcs']]],
  ['DP lunas', 'info', [['NC', 'Nisa Collection', 'Reseller', '10 pcs'], ['AH', 'Annisa Hijab', 'Agen', '36 pcs'], ['LS', 'Laila Store', 'Reseller', '8 pcs']]],
  ['Diproduksi', 'primary', [['TZ', 'Toko Zahwa', 'Distributor', '120 pcs'], ['RG', 'Rumah Gamis Ummi', 'Agen', '42 pcs']]],
  ['Dikirim', 'success', [['FO', 'Fitri Outfit', 'Member', '2 pcs'], ['AH', 'Annisa Hijab', 'Agen', '30 pcs']]],
];

const SEBELUM = ['Pesanan masuk dari 5 grup WhatsApp', 'Harga reseller dan agen dihitung manual', 'Cek mutasi bank satu per satu untuk DP', 'Rekap produksi pakai Excel semalaman', 'Reseller tanya status pesanan terus-menerus'];
const SESUDAH = ['Semua pesanan masuk dari satu link katalog', 'Harga otomatis sesuai level mitra', 'DP via VA/QRIS tercatat lunas sendiri', 'Rekap per varian siap begitu PO tutup', 'Reseller cek status sendiri dari HP'];

const REKAP: [string, string, number[]][] = [
  ['Dusty Rose', '#C98C9A', [24, 56, 41, 30, 151]],
  ['Sage', '#9DB09A', [18, 40, 44, 22, 124]],
  ['Navy', '#2F3B5C', [12, 31, 35, 19, 97]],
];

const REKAP_POIN: [IconName, string, string][] = [
  ['download', 'Ekspor Excel & PDF', 'Siap kirim ke penjahit, dapur produksi, atau maklon.'],
  ['shield', 'Hanya pesanan yang sah', 'Pesanan tanpa DP tidak ikut dihitung produksi.'],
  ['clock', 'PO tutup otomatis', 'Tidak ada pesanan susulan yang bikin rekap berubah.'],
];

const USAHA = [
  ['gamis-alesha', 'Fashion & hijab', 'PO koleksi Lebaran, restock per warna & ukuran.'],
  ['hampers-nastar', 'Kuliner & hampers', 'PO kue kering, hampers, dan katering per tanggal kirim.'],
  ['serum-glow', 'Skincare & kosmetik', 'Pre order batch produksi untuk agen & reseller.'],
  ['tas-anyaman', 'Kerajinan & kreatif', 'Pesanan custom & produksi per gelombang.'],
];

const PAKET = [
  { nama: 'Mulai', untuk: 'UMKM yang baru mulai merapikan PO dari chat dan form.', harga: 'Gratis', catatan: '1% omzet, maks. Rp 99.000/bulan', aksi: 'Mulai gratis', isi: ['Katalog & form pesanan', 'Rekap pesanan otomatis', 'Invoice digital', 'Hingga 3 level harga'] },
  { nama: 'Usaha', unggulan: true, untuk: 'UMKM dengan PO rutin dan jaringan reseller.', harga: 'Rp 249.000', catatan: '+ 0,3% omzet, maks. Rp 749.000/bulan', aksi: 'Coba gratis 14 hari', isi: ['Semua fitur Mulai', 'Level harga tak terbatas', 'DP, cicilan, pelunasan otomatis', 'Rekap produksi per varian', 'Notifikasi WhatsApp', 'Pendampingan setup'] },
  { nama: 'Jaringan', untuk: 'Agen & distributor yang menjual ulang ke reseller.', harga: 'Rp 149.000', catatan: '+ 1% omzet, maks. Rp 249.000/bulan', aksi: 'Pilih Jaringan', isi: ['Katalog & harga untuk reseller kamu', 'Pesan ulang ke pemasok 1 klik', 'Laporan per reseller', 'Domain sendiri (add-on)'] },
];

const CERITA = [
  ['gamis-alesha', 'Rina A.', 'Nurra Label · hijab & gamis', 'Dulu rekap PO Lebaran makan tiga hari. Sekarang begitu PO tutup, rekap tinggal diunduh.'],
  ['hampers-nastar', 'Bu Ratna', 'Dapur Bu Ratna · kue & hampers', 'Order hampers dari 40 reseller dulu numpuk di chat. Sekarang semua masuk satu tempat, DP-nya langsung tercatat.'],
  ['serum-glow', 'Fajar M.', 'Glow Lokal · skincare', 'Harga agen dan reseller langsung beda sendiri. Nggak ada lagi salah kirim invoice.'],
];

const FAQ = [
  ['Saya bukan orang IT, bisa pakai?', 'Bisa. Kalau kamu bisa pakai WhatsApp dan Excel, kamu bisa pakai Prapesan. Tim kami bantu setup di awal, termasuk memindahkan data dari spreadsheet.'],
  ['Usaha saya kuliner, bukan fashion. Cocok?', 'Cocok. Varian bisa berupa ukuran & warna, rasa & isi paket, atau tanggal kirim. Selama usahamu terima pesanan dulu lalu produksi, Prapesan bisa dipakai.'],
  ['Bagaimana reseller membayar DP dan pelunasan?', 'Lewat Virtual Account atau QRIS. Status lunas tercatat otomatis, pengingat pelunasan dikirim lewat WhatsApp. Transfer manual tetap bisa dicatat.'],
  ['Apakah data usaha saya aman dan terpisah?', 'Ya. Setiap toko punya data sendiri yang terisolasi, dan akses tim diatur per peran (Owner, Admin, Gudang).'],
  ['Apa yang terjadi setelah uji coba 14 hari?', 'Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.'],
];

/** Omzet 8 minggu terakhir (juta rupiah), sama dengan grafik di Beranda dashboard. */
const OMZET = [18, 24, 21, 29, 34, 38, 36, 41];

function Poin({ isi, buruk }: { isi: string[]; buruk?: boolean }) {
  return (
    <ul className={`feature-list ${buruk ? 'feature-list--bad' : ''}`}>
      {isi.map((t) => (
        <li key={t}>
          <Icon name={buruk ? 'x' : 'check'} size="sm" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tiruan dashboard (dekoratif), angkanya mengikuti data contoh di /app. */
function DashboardMock() {
  const menu: [IconName, string][] = [['home', 'Beranda'], ['calendar', 'Sesi PO'], ['cart', 'Pesanan'], ['wallet', 'Tagihan'], ['package', 'Produk'], ['users', 'Mitra'], ['layers', 'Rekap produksi']];
  const stat = [['Omzet bulan ini', 'Rp 184,2 jt'], ['DP masuk', 'Rp 96,5 jt'], ['Mitra aktif', '63']];
  return (
    <div className="mock">
      <div className="mock__side">
        <span className="logo mock__logo"><LogoMark /><span>prapesan</span></span>
        {menu.map(([i, t], n) => (
          <span key={t} className={`mock__nav ${n === 0 ? 'is-on' : ''}`}><Icon name={i} size="sm" />{t}</span>
        ))}
      </div>
      <div className="mock__main">
        <div className="row between gap-3">
          <span className="h4">Beranda</span>
          <span className="badge badge--success">PO Lebaran · Batch 2 dibuka</span>
        </div>
        <div className="mock__stats">
          {stat.map(([a, b]) => (
            <div key={a} className="mock__tile"><span className="xs muted">{a}</span><span className="stat__value">{b}</span></div>
          ))}
        </div>
        <div className="mock__tile mock__chart">
          <span className="small semibold">Omzet per minggu</span>
          <div className="mock__bars">
            {OMZET.map((v, i) => (
              <span key={i} className={i === 7 ? 'is-on' : ''}><i style={{ height: `${(v / 44) * 100}%` }} /></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <SiteShell>
      <section className="hero lp-hero">
        <div className="container hero__grid">
          <div className="stack gap-6">
            <span className="eyebrow">Untuk UMKM yang jualan sistem pre order</span>
            <h1 className="display">
              Jualan PO jadi rapi: pesanan, tagihan, dan rekap <span className="mark">beres sendiri</span>
            </h1>
            <p className="lead">
              Ganti chat WhatsApp, Google Form, dan spreadsheet dengan satu sistem. Harga otomatis untuk agen dan
              reseller, tagihan DP sampai pelunasan, sampai rekap produksi yang siap dikirim ke vendor.
            </p>
            <div className="row wrap gap-3">
              <Link className="btn btn--primary btn--lg" href="/daftar">
                <span>Coba gratis 14 hari</span>
                <Icon name="arrowR" size="sm" />
              </Link>
              <Link className="btn btn--secondary btn--lg" href="/app">
                <span>Lihat demo interaktif</span>
              </Link>
            </div>
            <ul className="lp-ticks">
              {['Tanpa kartu kredit', 'Setup 15 menit', 'Bisa dari HP'].map((t) => (
                <li key={t}><Icon name="check" size="sm" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <img className="lp-hero__art" src={`${ART}/hero.webp`} alt="" width="1400" height="1150" fetchPriority="high" />
            <div className="glass float lp-hero__po">
              <span className="xs muted">PO Lebaran · Batch 2</span>
              <span className="lp-hero__num num">832<small> / 1.000 pcs</small></span>
              <div className="progress"><div className="progress__bar" style={{ width: '83.2%' }} /></div>
            </div>
            <div className="glass float row gap-3 lp-hero__dp">
              <span className="icon-box icon-box--dark icon-box--sm"><Icon name="check" size="sm" /></span>
              <span className="stack">
                <span className="small semibold">DP diterima otomatis</span>
                <span className="xs muted">Rp 1.250.000 · QRIS</span>
              </span>
            </div>
            <div className="glass float row gap-3 lp-hero__rekap">
              <span className="icon-box icon-box--sm"><Icon name="download" size="sm" /></span>
              <span className="small semibold">Rekap produksi siap diunduh</span>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-logos">
        <div className="container stack gap-5">
          <span className="small muted t-center">Contoh UMKM yang cocok memakai Prapesan (ilustrasi)</span>
          <div className="logos w-full">
            <span>Nurra Label</span>
            <span>Dapur Bu Ratna</span>
            <span>Kopi Lereng</span>
            <span>Glow Lokal</span>
            <span>Anyaman Sasak</span>
          </div>
        </div>
      </section>

      <section className="section lp-dash">
        <div className="container">
          <div className="section-head">
            <h2 className="h1">Seluruh PO terlihat dalam satu layar</h2>
            <p className="lead">Uang masuk, kuota, dan tagihan yang belum dibayar, langsung dari pesanan yang masuk.</p>
          </div>
          <div className="lp-stage" aria-hidden="true">
            <DashboardMock />
            <div className="card lp-stage__mitra">
              <span className="small semibold">Mitra teratas</span>
              {[['TZ', 'Toko Zahwa', 'Distributor', 92], ['AH', 'Annisa Hijab', 'Agen', 58], ['NC', 'Nisa Collection', 'Reseller', 34]].map(([a, b, c, w]) => (
                <div key={b} className="row gap-3">
                  <span className="avatar">{a}</span>
                  <span className="stack grow gap-1">
                    <span className="row between"><span className="small semibold">{b}</span><span className="xs muted">{c}</span></span>
                    <span className="progress"><span className="progress__bar" style={{ display: 'block', width: `${w}%` }} /></span>
                  </span>
                </div>
              ))}
            </div>
            <div className="card lp-stage__tutup">
              <span className="xs muted">PO tutup dalam</span>
              <span className="lp-stage__hari">4 hari</span>
              <span className="xs muted">Kuota terisi 83%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section lp-steps">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Cara kerja</span>
            <h2 className="h1">Satu siklus PO dalam 4 langkah</h2>
            <p className="lead">Dari buka PO sampai barang dikirim, tanpa satu pun spreadsheet.</p>
          </div>
          <ol className="grid grid-4 lp-steps__list">
            {LANGKAH.map(([img, t, d], i) => (
              <li key={img} className="card lp-step">
                <img src={`${ART}/${img}.webp`} alt="" width="600" height="600" loading="lazy" />
                <span className="lp-step__no num">{`0${i + 1}`}</span>
                <h3 className="h4">{t}</h3>
                <p className="small muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section lp-roles">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Fitur</span>
            <h2 className="h1">Satu sistem untuk owner, tim, dan reseller</h2>
            <p className="lead">Setiap orang melihat yang ia butuhkan, dari data yang sama.</p>
          </div>
        </div>
        <div className="lp-board" aria-hidden="true">
          <div className="lp-board__plane">
            {PAPAN.map(([judul, tone, kartu]) => (
              <div key={judul} className="lp-board__col">
                <span className="row between"><span className="small semibold">{judul}</span><span className={`badge badge--plain badge--${tone}`}>{kartu.length}</span></span>
                {kartu.map(([ini, nama, lvl, qty]) => (
                  <div key={nama} className="lp-board__card">
                    <span className="row gap-3"><span className="avatar">{ini}</span><span className="stack"><span className="small semibold">{nama}</span><span className="xs muted">{lvl}</span></span></span>
                    <span className="row between"><span className="xs muted">Gamis Alesha</span><span className="xs semibold num">{qty}</span></span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="container">
          <div className="grid grid-3 lp-roles__list">
            {PERAN.map(([ic, t, d, isi]) => (
              <article key={t} className="stack gap-4">
                <span className="icon-box icon-box--dark"><Icon name={ic} /></span>
                <div className="stack gap-2">
                  <h3 className="h3">{t}</h3>
                  <p className="muted">{d}</p>
                </div>
                <Poin isi={isi} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section lp-portal">
        <div className="container lp-split">
          <div className="lp-portal__art" aria-hidden="true">
            <img src={`${ART}/phone.webp`} alt="" width="1000" height="1000" loading="lazy" />
            <div className="glass lp-portal__price">
              <img className="thumb" src={`${PRODUK}/gamis-alesha.webp`} alt="" width="640" height="640" loading="lazy" />
              <span className="stack"><span className="small semibold">Gamis Alesha</span><span className="xs muted">Harga Reseller</span></span>
              <span className="price">Rp 215.000</span>
            </div>
            <div className="glass row gap-3 lp-portal__paid">
              <span className="icon-box icon-box--success icon-box--sm"><Icon name="check" size="sm" /></span>
              <span className="small semibold">DP lunas via QRIS</span>
            </div>
          </div>
          <div className="stack gap-6">
            <h2 className="h1">Reseller buka link, lihat harganya sendiri, lalu pesan</h2>
            <p className="lead">
              Portal toko dibuat untuk layar HP. Tiap mitra masuk dengan level masing-masing, jadi harga distributor,
              agen, dan reseller tidak pernah tertukar.
            </p>
            <Poin isi={['Katalog dengan harga levelnya', 'Bayar DP via VA atau QRIS', 'Cek status pesanan & tagihan']} />
            <div className="row wrap gap-3">
              <Link className="btn btn--primary btn--lg" href="/toko"><span>Buka contoh toko</span></Link>
              <Link className="btn btn--secondary btn--lg" href="/fitur"><span>Semua fitur</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section lp-compare">
        <div className="container">
          <h2 className="lp-statement">
            Dari chat berantakan ke data yang rapi: <b>pesanan, harga, dan DP</b> tercatat di satu tempat, lalu{' '}
            <b>rekap produksi</b> tinggal diunduh.
          </h2>
          <div className="grid grid-2">
            <div className="lp-compare__old stack gap-5">
              <h3 className="h3 muted">Tanpa Prapesan</h3>
              <Poin isi={SEBELUM} buruk />
            </div>
            <div className="card card--raised lp-compare__new stack gap-5">
              <h3 className="h3">Dengan Prapesan</h3>
              <Poin isi={SESUDAH} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container lp-split">
          <div className="stack gap-6">
            <span className="eyebrow">Rekap produksi</span>
            <h2 className="h1">Dari pesanan ke vendor tanpa hitung manual</h2>
            <p className="lead">
              Begitu PO tutup, Prapesan menjumlahkan semua pesanan yang DP-nya lunas per produk dan varian: ukuran,
              warna, rasa, atau isi paket.
            </p>
            {REKAP_POIN.map(([ic, t, d]) => (
              <div key={t} className="row start gap-4">
                <span className="icon-box"><Icon name={ic} /></span>
                <div>
                  <h3 className="h4">{t}</h3>
                  <p className="small muted">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lp-rekap">
            <div className="card card--raised" style={{ padding: 24 }}>
              <div className="row between wrap gap-3">
                <div>
                  <h3 className="h4">Rekap produksi</h3>
                  <span className="xs muted">PO Lebaran · Batch 2 · per 12 Mar 23.59</span>
                </div>
                <button data-act="export" data-scope="card" data-file="contoh-rekap-produksi" className="btn btn--secondary btn--sm" type="button">
                  <Icon name="download" size="sm" />
                  <span>Ekspor Excel</span>
                </button>
              </div>
              <p className="small semibold mt-4">Gamis Alesha</p>
              <div className="table-wrap mt-2">
                <table className="table table--grid table--compact">
                  <thead>
                    <tr>{['Warna', 'S', 'M', 'L', 'XL', 'Total'].map((h) => <th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {REKAP.map(([warna, hex, qty]) => (
                      <tr key={warna}>
                        <td>
                          <span className="row gap-2">
                            <i style={{ width: 12, height: 12, borderRadius: 4, background: hex }} />
                            {warna}
                          </span>
                        </td>
                        {qty.map((n, i) => <td key={i} className={`num ${i === 4 ? 'strong' : ''}`}>{n}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="untuk-siapa">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Untuk siapa</span>
            <h2 className="h1">Satu sistem untuk berbagai UMKM yang jualan PO</h2>
            <p className="lead">Selama usahamu terima pesanan dulu, produksi kemudian, Prapesan bisa dipakai.</p>
          </div>
          <div className="grid grid-4 keep-2">
            {USAHA.map(([img, t, d]) => (
              <article key={img} className="product-card">
                <div className="product-card__img">
                  <img src={`${PRODUK}/${img}.webp`} alt={`Ilustrasi produk ${t}`} loading="lazy" width="640" height="640" />
                </div>
                <div className="product-card__body gap-2" style={{ padding: '16px 16px 20px' }}>
                  <h3 className="h4">{t}</h3>
                  <p className="small muted">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="harga">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Harga</span>
            <h2 className="h1">Mulai gratis, bayar sesuai omzet</h2>
            <p className="lead">
              Uji coba gratis 14 hari di semua paket. Ada batas atasnya, jadi tagihan nggak pernah bikin kaget.
            </p>
          </div>
          <div className="grid grid-3" style={{ alignItems: 'stretch' }}>
            {PAKET.map((p) => (
              <article key={p.nama} className={`card plan ${p.unggulan ? 'plan--featured' : ''}`}>
                <div className="row between">
                  <h3 className="h3">{p.nama}</h3>
                  {p.unggulan && <span className="badge badge--gold badge--plain">Paling cocok untuk UMKM</span>}
                </div>
                <p className="small muted">{p.untuk}</p>
                <div className="stack gap-2">
                  <span className="plan__price">{p.harga}</span>
                  <span className="xs muted">{p.catatan}</span>
                </div>
                <Link className={`btn btn--block ${p.unggulan ? 'btn--primary' : 'btn--secondary'}`} href="/daftar">
                  <span>{p.aksi}</span>
                </Link>
                <Poin isi={p.isi} />
              </article>
            ))}
          </div>
          <div className="card card--dark on-dark mt-6" data-calc="" style={{ padding: '28px 32px' }}>
            <div className="row wrap gap-8">
              <div className="stack gap-4 grow" style={{ minWidth: 260 }}>
                <div className="row between semibold wrap gap-2">
                  <label htmlFor="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                  <span className="num" data-calc-omzet="">Rp 50.000.000</span>
                </div>
                <input className="range" id="calc-omzet" type="range" min="5" max="250" step="5" defaultValue="50" aria-label="Omzet per bulan dalam juta rupiah" />
                <div className="row between xs subtle">
                  <span>Rp 5 jt</span>
                  <span>Rp 250 jt</span>
                </div>
              </div>
              <div className="stack gap-1 lp-calc__out">
                <span className="xs muted">Estimasi paket Usaha</span>
                <span className="h2 num" data-calc-fee="">Rp 399.000 / bulan</span>
                <span className="xs muted" data-calc-pct="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2 className="h1">Lebih sedikit rekap, lebih banyak jualan</h2>
            <p className="lead">Kutipan ilustrasi untuk desain; ganti dengan testimoni UMKM pilot.</p>
          </div>
          <div className="grid grid-3">
            {CERITA.map(([img, nama, toko, isi]) => (
              <figure key={nama} className="card card--pad stack gap-6 between">
                <blockquote className="lp-quote">“{isi}”</blockquote>
                <figcaption className="row gap-3">
                  <img className="thumb" src={`${PRODUK}/${img}.webp`} alt="" loading="lazy" width="640" height="640" />
                  <div>
                    <div className="semibold">{nama}</div>
                    <div className="xs muted">{toko}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container lp-faq">
          <div className="section-head section-head--left">
            <h2 className="h1">Pertanyaan yang sering muncul</h2>
            <p className="lead">Belum terjawab? Lihat <Link className="lp-link" href="/bantuan">pusat bantuan</Link>.</p>
          </div>
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Icon name="plus" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-cta">
        <div className="container">
          <CtaBand />
        </div>
      </section>
    </SiteShell>
  );
}
