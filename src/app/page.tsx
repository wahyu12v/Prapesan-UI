import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sistem pre order untuk UMKM' };

export default function Page() {
  return (
    <SiteShell>
      {' '}
      <section className="hero">
        <div className="container hero__grid">
          {' '}
          <div className="stack gap-6">
            {' '}
            <span className="pill" style={{ alignSelf: 'flex-start' }}>
              <span className="pill__dot" />
              Untuk UMKM yang jualan sistem pre order
            </span>{' '}
            <h1 className="display">
              Jualan PO jadi rapi: pesanan, tagihan, dan rekap <span className="mark">beres sendiri</span>
            </h1>{' '}
            <p className="lead">
              Ganti chat WhatsApp, Google Form, dan spreadsheet dengan satu sistem. Harga otomatis untuk agen dan
              reseller, tagihan DP sampai pelunasan, sampai rekap produksi yang siap dikirim ke vendor.
            </p>{' '}
            <div className="row wrap gap-3">
              <Link className="btn btn--primary btn--lg" href="/daftar">
                <span>Coba gratis 14 hari</span>
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link className="btn btn--secondary btn--lg" href="/app">
                <span>Lihat demo interaktif</span>
              </Link>
            </div>{' '}
            <div className="row wrap gap-2">
              <span className="badge badge--plain" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Tanpa kartu kredit
              </span>
              <span className="badge badge--plain" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Setup 15 menit
              </span>
              <span className="badge badge--plain" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Bisa dari HP
              </span>
            </div>{' '}
          </div>
          <div className="hero__visual" aria-hidden="true">
            {' '}
            <div className="card card--dark float" style={{ left: '8%', right: '0', top: '0', padding: '22px 24px' }}>
              {' '}
              <div className="row between">
                <span className="row gap-2 xs" style={{ color: '#B8BFCC' }}>
                  <i style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'var(--c-gold)' }} />
                  <i style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#55617A' }} />
                  <i style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#55617A' }} />
                  <span className="mono" style={{ marginLeft: '6px' }}>
                    po-lebaran-batch-2/
                  </span>
                </span>
                <span className="badge badge--gold">Dibuka</span>
              </div>{' '}
              <div className="grid grid-3 mt-4" style={{ gap: '10px' }}>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,.06)',
                    border: '1px solid rgba(255,255,255,.1)',
                  }}
                >
                  <div className="xs subtle">Pesanan</div>
                  <div className="h2 num" style={{ color: 'var(--accent)' }}>
                    248
                  </div>
                </div>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,.06)',
                    border: '1px solid rgba(255,255,255,.1)',
                  }}
                >
                  <div className="xs subtle">Reseller</div>
                  <div className="h2 num" style={{ color: 'var(--accent)' }}>
                    63
                  </div>
                </div>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,.06)',
                    border: '1px solid rgba(255,255,255,.1)',
                  }}
                >
                  <div className="xs subtle">DP lunas</div>
                  <div className="h2 num" style={{ color: 'var(--accent)' }}>
                    86%
                  </div>
                </div>
              </div>{' '}
              <div className="terminal mt-4">
                <div>
                  <span className="p">$</span> rekap --sesi lebaran-2
                </div>
                <div>
                  ├─ Gamis Alesha ........ <b>529 pcs</b>
                </div>
                <div>
                  ├─ Khimar Nadia ........ <b>196 pcs</b>
                </div>
                <div>
                  └─ Set Zahwa ........... <b>88 pcs</b>
                </div>
                <div className="c"># siap dikirim ke konveksi (Excel / PDF)</div>
              </div>{' '}
            </div>{' '}
            <div
              className="card float"
              style={{ left: '0', top: '63%', width: '200px', overflow: 'hidden', boxShadow: 'var(--sh-md)' }}
            >
              <img
                src="/assets/img/produk/hampers-nastar.svg"
                alt="Hampers Nastar Premium"
                loading="lazy"
                width="400"
                height="400"
              />
              <div style={{ padding: '12px 14px' }}>
                <div className="small semibold">Hampers Nastar Premium</div>
                <div className="xs subtle">Harga Reseller</div>
                <div className="price">Rp 185.000</div>
              </div>
            </div>{' '}
            <div className="toast float" style={{ left: '44%', top: '70%', animation: 'none' }}>
              <span className="icon-box icon-box--accent icon-box--sm icon-box--round">
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                </svg>
              </span>
              <div>
                <div className="toast__title">DP diterima otomatis</div>
                <div className="toast__desc">Rp 1.250.000 · QRIS · Reseller Nisa</div>
              </div>
            </div>{' '}
            <div className="card float row gap-3" style={{ left: '50%', top: '88%', padding: '10px 14px' }}>
              <span className="icon-box icon-box--success icon-box--sm icon-box--round">
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect width="12" height="8" x="6" y="14" />
                </svg>
              </span>
              <span className="small semibold">Rekap produksi siap diunduh</span>
            </div>{' '}
          </div>{' '}
        </div>
      </section>{' '}
      <section className="section--tight" style={{ background: '#fff', borderBlock: '1px solid var(--border)' }}>
        <div className="container stack gap-4" style={{ alignItems: 'center' }}>
          <span className="xs subtle">Contoh UMKM yang cocok memakai Prapesan (ilustrasi)</span>
          <div className="logos w-full">
            <span>Nurra Label</span>
            <span>Dapur Bu Ratna</span>
            <span>Kopi Lereng</span>
            <span>Glow Lokal</span>
            <span>Anyaman Sasak</span>
          </div>
        </div>
      </section>{' '}
      <section className="section" id="untuk-siapa">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Untuk siapa</span>
            <h2 className="h1">Satu sistem untuk berbagai UMKM yang jualan PO</h2>
            <p className="lead">Selama usahamu terima pesanan dulu, produksi kemudian, Prapesan bisa dipakai.</p>
          </div>{' '}
          <div className="grid grid-4">
            <article className="product-card">
              <img
                src="/assets/img/produk/gamis-alesha.svg"
                alt={'Fashion & hijab'}
                loading="lazy"
                width="400"
                height="400"
              />
              <div className="product-card__body gap-2">
                <h3 className="h4">Fashion &amp; hijab</h3>
                <p className="small muted">PO koleksi Lebaran, restock per warna &amp; ukuran.</p>
              </div>
            </article>
            <article className="product-card">
              <img
                src="/assets/img/produk/hampers-nastar.svg"
                alt={'Kuliner & hampers'}
                loading="lazy"
                width="400"
                height="400"
              />
              <div className="product-card__body gap-2">
                <h3 className="h4">Kuliner &amp; hampers</h3>
                <p className="small muted">PO kue kering, hampers, dan katering per tanggal kirim.</p>
              </div>
            </article>
            <article className="product-card">
              <img
                src="/assets/img/produk/serum-glow.svg"
                alt={'Skincare & kosmetik'}
                loading="lazy"
                width="400"
                height="400"
              />
              <div className="product-card__body gap-2">
                <h3 className="h4">Skincare &amp; kosmetik</h3>
                <p className="small muted">Pre order batch produksi untuk agen &amp; reseller.</p>
              </div>
            </article>
            <article className="product-card">
              <img
                src="/assets/img/produk/tas-anyaman.svg"
                alt={'Kerajinan & kreatif'}
                loading="lazy"
                width="400"
                height="400"
              />
              <div className="product-card__body gap-2">
                <h3 className="h4">Kerajinan &amp; kreatif</h3>
                <p className="small muted">Pesanan custom &amp; produksi per gelombang.</p>
              </div>
            </article>
          </div>
        </div>
      </section>{' '}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sebelum vs sesudah</span>
            <h2 className="h1">Dari chat berantakan ke data yang rapi</h2>
          </div>{' '}
          <div className="grid grid-2">
            <div
              className="card card--flat card--pad stack gap-4"
              style={{ borderStyle: 'dashed', background: 'transparent' }}
            >
              <h3 className="h3 row gap-2 muted">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
                Tanpa Prapesan
              </h3>
              <ul className="feature-list feature-list--bad">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>Pesanan masuk dari 5 grup WhatsApp</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>Harga reseller dan agen dihitung manual</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>Cek mutasi bank satu per satu untuk DP</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>Rekap produksi pakai Excel semalaman</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>Reseller tanya status pesanan terus-menerus</span>
                </li>
              </ul>
            </div>{' '}
            <div className="card card--raised card--pad stack gap-4">
              <h3 className="h3 row gap-2">
                <span className="icon-box icon-box--success icon-box--sm icon-box--round">
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Dengan Prapesan
              </h3>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Semua pesanan masuk dari satu link katalog</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Harga otomatis sesuai level mitra</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>DP via VA/QRIS tercatat lunas sendiri</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Rekap per varian siap begitu PO tutup</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Reseller cek status sendiri dari HP</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Cara kerja</span>
            <h2 className="h1">Satu siklus PO dalam 4 langkah</h2>
            <p className="lead">Dari buka PO sampai barang dikirim, tanpa satu pun spreadsheet.</p>
          </div>{' '}
          <ol className="grid grid-4" style={{ listStyle: 'none' }}>
            <li className="card card--pad stack gap-4">
              <div className="row between">
                <span className="icon-box icon-box--accent icon-box--lg">
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                    <circle cx="7.5" cy="7.5" r="1" />
                  </svg>
                </span>
                <span className="h2" style={{ color: 'var(--border-strong)' }}>
                  01
                </span>
              </div>
              <h3 className="h4">Atur produk &amp; harga level</h3>
              <p className="small muted">Input sekali, harga agen sampai eceran terhitung otomatis.</p>
            </li>
            <li className="card card--pad stack gap-4">
              <div className="row between">
                <span className="icon-box icon-box--accent icon-box--lg">
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </span>
                <span className="h2" style={{ color: 'var(--border-strong)' }}>
                  02
                </span>
              </div>
              <h3 className="h4">Buka PO &amp; bagikan link</h3>
              <p className="small muted">Jadwal buka-tutup otomatis dan kuota per produk.</p>
            </li>
            <li className="card card--pad stack gap-4">
              <div className="row between">
                <span className="icon-box icon-box--accent icon-box--lg">
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                  </svg>
                </span>
                <span className="h2" style={{ color: 'var(--border-strong)' }}>
                  03
                </span>
              </div>
              <h3 className="h4">Reseller pesan &amp; bayar DP</h3>
              <p className="small muted">Bayar lewat VA atau QRIS, status lunas tercatat sendiri.</p>
            </li>
            <li className="card card--pad stack gap-4">
              <div className="row between">
                <span className="icon-box icon-box--dark icon-box--lg">
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                  </svg>
                </span>
                <span className="h2" style={{ color: 'var(--border-strong)' }}>
                  04
                </span>
              </div>
              <h3 className="h4">Unduh rekap produksi</h3>
              <p className="small muted">Jumlah per varian siap dikirim ke vendor, Excel atau PDF.</p>
            </li>
          </ol>
        </div>
      </section>{' '}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Fitur</span>
            <h2 className="h1">Satu sistem untuk owner, tim, dan reseller</h2>
            <p className="lead">Setiap orang melihat yang ia butuhkan, dari data yang sama.</p>
          </div>{' '}
          <div className="grid grid-3">
            <article className="card card--pad stack gap-4">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3v18h18" />
                  <path d="M18 17V9M13 17V5M8 17v-3" />
                </svg>
              </span>
              <h3 className="h3">Owner UMKM</h3>
              <p className="small muted" style={{}}>
                Tahu uang masuk dan jumlah produksi tanpa tanya admin.
              </p>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Ringkasan omzet &amp; DP per PO</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Laporan per reseller dan produk</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Tagihan jatuh tempo terpantau</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Pantau dari HP</span>
                </li>
              </ul>
            </article>
            <article className="card card--pad stack gap-4 card--dark">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m7.5 4.27 9 5.15" />
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </span>
              <h3 className="h3">Admin &amp; tim</h3>
              <p className="small" style={{ color: '#C9CFDA' }}>
                Rekap harian selesai dalam hitungan menit.
              </p>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Import produk &amp; harga dari Excel</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Harga khusus per reseller</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Konfirmasi pembayaran satu klik</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Riwayat perubahan harga</span>
                </li>
              </ul>
            </article>
            <article className="card card--pad stack gap-4">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <h3 className="h3">Agen &amp; reseller</h3>
              <p className="small muted" style={{}}>
                Pesan dan bayar dari HP, tanpa kirim bukti transfer.
              </p>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Katalog dengan harga levelnya</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Bayar DP via VA atau QRIS</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Cek status pesanan &amp; tagihan</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Pasang di layar HP (PWA)</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>{' '}
      <section className="section">
        <div className="container grid grid-2" style={{ gap: '56px', alignItems: 'center' }}>
          {' '}
          <div className="card card--raised" style={{ padding: '20px' }}>
            <div className="row between wrap gap-3">
              <div>
                <h3 className="h4">Rekap produksi</h3>
                <span className="xs subtle">PO Lebaran · Batch 2 · per 12 Mar 23.59</span>
              </div>
              <button data-act="export" data-scope="card" data-file="contoh-rekap-produksi" className="btn btn--secondary btn--sm" type="button">
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5M12 15V3" />
                </svg>
                <span>Ekspor Excel</span>
              </button>
            </div>{' '}
            <div className="chips mt-4">
              <span className="chip is-active" style={{ height: '32px' }}>
                Gamis Alesha
              </span>
              <span className="chip" style={{ height: '32px' }}>
                Khimar Nadia
              </span>
              <span className="chip" style={{ height: '32px' }}>
                Set Zahwa
              </span>
            </div>{' '}
            <div className="table-wrap mt-4">
              <table className="table table--grid table--compact">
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
                    <td>
                      <span className="row gap-2">
                        <i style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#C98C9A' }} />
                        Dusty Rose
                      </span>
                    </td>
                    <td className="num">24</td>
                    <td className="num">56</td>
                    <td className="num">41</td>
                    <td className="num">30</td>
                    <td className="num strong">151</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#9DB09A' }} />
                        Sage
                      </span>
                    </td>
                    <td className="num">18</td>
                    <td className="num">40</td>
                    <td className="num">44</td>
                    <td className="num">22</td>
                    <td className="num strong">124</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#2F3B5C' }} />
                        Navy
                      </span>
                    </td>
                    <td className="num">12</td>
                    <td className="num">31</td>
                    <td className="num">35</td>
                    <td className="num">19</td>
                    <td className="num strong">97</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>{' '}
          <div className="stack gap-6">
            <span className="eyebrow">Rekap produksi</span>
            <h2 className="h1">Dari pesanan ke vendor tanpa hitung manual</h2>
            <p className="lead">
              Begitu PO tutup, Prapesan menjumlahkan semua pesanan yang DP-nya lunas per produk dan varian: ukuran,
              warna, rasa, atau isi paket.
            </p>{' '}
            <div className="row start gap-4">
              <span className="icon-box icon-box--accent">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5M12 15V3" />
                </svg>
              </span>
              <div>
                <h3 className="h4">Ekspor Excel &amp; PDF</h3>
                <p className="small muted">Siap kirim ke penjahit, dapur produksi, atau maklon.</p>
              </div>
            </div>
            <div className="row start gap-4">
              <span className="icon-box icon-box--accent">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div>
                <h3 className="h4">Hanya pesanan yang sah</h3>
                <p className="small muted">Pesanan tanpa DP tidak ikut dihitung produksi.</p>
              </div>
            </div>
            <div className="row start gap-4">
              <span className="icon-box icon-box--accent">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <div>
                <h3 className="h4">PO tutup otomatis</h3>
                <p className="small muted">Tidak ada pesanan susulan yang bikin rekap berubah.</p>
              </div>
            </div>
          </div>{' '}
        </div>
      </section>{' '}
      <section className="section section--alt" id="harga">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Harga</span>
            <h2 className="h1">Mulai gratis, bayar sesuai omzet</h2>
            <p className="lead">
              Uji coba gratis 14 hari di semua paket. Ada batas atasnya, jadi tagihan nggak pernah bikin kaget.
            </p>
          </div>
          <div className="grid grid-3" style={{ alignItems: 'stretch' }}>
            <article className="card plan">
              <div className="row between">
                <h3 className="h3">Mulai</h3>
              </div>
              <p className="small muted">UMKM yang baru mulai merapikan PO dari chat dan form.</p>
              <div className="stack gap-2">
                <span className="plan__price">Gratis</span>
                <span className="xs subtle">1% omzet, maks. Rp 99.000/bulan</span>
              </div>
              <Link className="btn btn--secondary btn--block" href="/daftar">
                <span>Mulai gratis</span>
              </Link>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Katalog &amp; form pesanan</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Rekap pesanan otomatis</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Invoice digital</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Hingga 3 level harga</span>
                </li>
              </ul>
            </article>
            <article className="card plan plan--featured">
              <div className="row between">
                <h3 className="h3">Usaha</h3>
                <span className="badge badge--gold">Paling cocok untuk UMKM</span>
              </div>
              <p className="small muted">UMKM dengan PO rutin dan jaringan reseller.</p>
              <div className="stack gap-2">
                <span className="plan__price">Rp 249.000</span>
                <span className="xs subtle">+ 0,3% omzet, maks. Rp 749.000/bulan</span>
              </div>
              <Link className="btn btn--primary btn--block" href="/daftar">
                <span>Coba gratis 14 hari</span>
              </Link>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Semua fitur Mulai</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Level harga tak terbatas</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>DP, cicilan, pelunasan otomatis</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Rekap produksi per varian</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Notifikasi WhatsApp</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Pendampingan setup</span>
                </li>
              </ul>
            </article>
            <article className="card plan">
              <div className="row between">
                <h3 className="h3">Jaringan</h3>
              </div>
              <p className="small muted">Agen &amp; distributor yang menjual ulang ke reseller.</p>
              <div className="stack gap-2">
                <span className="plan__price">Rp 149.000</span>
                <span className="xs subtle">+ 1% omzet, maks. Rp 249.000/bulan</span>
              </div>
              <Link className="btn btn--secondary btn--block" href="/daftar">
                <span>Pilih Jaringan</span>
              </Link>
              <ul className="feature-list">
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Katalog &amp; harga untuk reseller kamu</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Pesan ulang ke pemasok 1 klik</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Laporan per reseller</span>
                </li>
                <li>
                  <svg
                    className="ic ic-sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Domain sendiri (add-on)</span>
                </li>
              </ul>
            </article>
          </div>
          <div className="card card--dark on-dark mt-6" data-calc="" style={{ padding: '28px 32px' }}>
            <div className="row wrap gap-8">
              <div className="stack gap-4 grow" style={{ minWidth: '260px' }}>
                <div className="row between semibold">
                  <label htmlFor="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                  <span className="num" style={{ color: 'var(--accent)' }} data-calc-omzet="">
                    Rp 50.000.000
                  </span>
                </div>
                <input
                  className="range"
                  id="calc-omzet"
                  type="range"
                  min="5"
                  max="250"
                  step="5"
                  defaultValue="50"
                  aria-label="Omzet per bulan dalam juta rupiah"
                />
                <div className="row between xs subtle">
                  <span>Rp 5 jt</span>
                  <span>Rp 250 jt</span>
                </div>
              </div>
              <div
                className="stack gap-1"
                style={{ padding: '16px 22px', borderRadius: '14px', background: '#fff', color: 'var(--text)' }}
              >
                <span className="xs subtle">Estimasi paket Usaha</span>
                <span className="h2 num" data-calc-fee="">
                  Rp 399.000 / bulan
                </span>
                <span className="xs muted" data-calc-pct="" />
              </div>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Cerita pengguna</span>
            <h2 className="h1">Lebih sedikit rekap, lebih banyak jualan</h2>
            <p className="lead">Kutipan ilustrasi untuk desain; ganti dengan testimoni UMKM pilot.</p>
          </div>{' '}
          <div className="grid grid-3">
            <figure className="card card--pad stack gap-5 between">
              <div className="stack gap-3">
                <span style={{ color: 'var(--c-gold)', letterSpacing: '2px' }} aria-label="5 dari 5 bintang">
                  ★★★★★
                </span>
                <blockquote>
                  “Dulu rekap PO Lebaran makan tiga hari. Sekarang begitu PO tutup, rekap tinggal diunduh.”
                </blockquote>
              </div>
              <figcaption className="row gap-3">
                <img
                  className="thumb"
                  src="/assets/img/produk/gamis-alesha.svg"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <div>
                  <div className="semibold">Rina A.</div>
                  <div className="xs subtle">Nurra Label · hijab &amp; gamis</div>
                </div>
              </figcaption>
            </figure>
            <figure className="card card--pad stack gap-5 between">
              <div className="stack gap-3">
                <span style={{ color: 'var(--c-gold)', letterSpacing: '2px' }} aria-label="5 dari 5 bintang">
                  ★★★★★
                </span>
                <blockquote>
                  “Order hampers dari 40 reseller dulu numpuk di chat. Sekarang semua masuk satu tempat, DP-nya langsung
                  tercatat.”
                </blockquote>
              </div>
              <figcaption className="row gap-3">
                <img
                  className="thumb"
                  src="/assets/img/produk/hampers-nastar.svg"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <div>
                  <div className="semibold">Bu Ratna</div>
                  <div className="xs subtle">Dapur Bu Ratna · kue &amp; hampers</div>
                </div>
              </figcaption>
            </figure>
            <figure className="card card--pad stack gap-5 between">
              <div className="stack gap-3">
                <span style={{ color: 'var(--c-gold)', letterSpacing: '2px' }} aria-label="5 dari 5 bintang">
                  ★★★★★
                </span>
                <blockquote>
                  “Harga agen dan reseller langsung beda sendiri. Nggak ada lagi salah kirim invoice.”
                </blockquote>
              </div>
              <figcaption className="row gap-3">
                <img
                  className="thumb"
                  src="/assets/img/produk/serum-glow.svg"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <div>
                  <div className="semibold">Fajar M.</div>
                  <div className="xs subtle">Glow Lokal · skincare</div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>{' '}
      <section className="section section--alt" id="faq">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="h1">Pertanyaan yang sering muncul</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>
                Saya bukan orang IT, bisa pakai?
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>
                Bisa. Kalau kamu bisa pakai WhatsApp dan Excel, kamu bisa pakai Prapesan. Tim kami bantu setup di awal,
                termasuk memindahkan data dari spreadsheet.
              </p>
            </details>
            <details>
              <summary>
                Usaha saya kuliner, bukan fashion. Cocok?
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>
                Cocok. Varian bisa berupa ukuran &amp; warna, rasa &amp; isi paket, atau tanggal kirim. Selama usahamu
                terima pesanan dulu lalu produksi, Prapesan bisa dipakai.
              </p>
            </details>
            <details>
              <summary>
                Bagaimana reseller membayar DP dan pelunasan?
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>
                Lewat Virtual Account atau QRIS. Status lunas tercatat otomatis, pengingat pelunasan dikirim lewat
                WhatsApp. Transfer manual tetap bisa dicatat.
              </p>
            </details>
            <details>
              <summary>
                Apakah data usaha saya aman dan terpisah?
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>
                Ya. Setiap toko punya data sendiri yang terisolasi, dan akses tim diatur per peran (Owner, Admin,
                Gudang).
              </p>
            </details>
            <details>
              <summary>
                Apa yang terjadi setelah uji coba 14 hari?
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.</p>
            </details>
          </div>
        </div>
      </section>{' '}
      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="card card--dark on-dark cta-band stack gap-5" style={{ alignItems: 'center' }}>
            <h2 className="h1" style={{ maxWidth: '720px' }}>
              Siap buka PO berikutnya tanpa ribet?
            </h2>
            <p className="lead" style={{ color: '#C9CFDA', maxWidth: '620px' }}>
              Coba gratis 14 hari, atau ngobrol dulu dengan tim kami. Setup dibantu sampai jalan.
            </p>
            <div className="row wrap center gap-3">
              <Link className="btn btn--primary btn--lg" href="/daftar">
                <span>Coba gratis 14 hari</span>
              </Link>
              <a data-act="wa" className="btn btn--secondary btn--lg" href="#">
                <svg
                  className="ic ic-sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
