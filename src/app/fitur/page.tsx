import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Fitur' };

export default function Page() {
  return (
    <SiteShell active="Fitur">
      {' '}
      <section className="hero" style={{ paddingBottom: '40px' }}>
        <div className="container section-head" style={{ marginBottom: '0' }}>
          <span className="eyebrow">Fitur lengkap</span>
          <h1 className="display">Semua yang dibutuhkan UMKM untuk jualan PO</h1>
          <p className="lead">
            Dirancang dari alur PO yang biasa dijalankan lewat chat dan spreadsheet, lalu dibuat otomatis.
          </p>
        </div>
      </section>{' '}
      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container grid grid-3">
          <article className="card card--pad stack gap-3">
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
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
            </span>
            <h2 className="h4">Katalog untuk reseller</h2>
            <p className="small muted">Link toko sendiri, harga tampil sesuai level yang login.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
            <h2 className="h4">Harga per level</h2>
            <p className="small muted">Agen, reseller, eceran. Aturan otomatis atau isi manual per varian.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
            <h2 className="h4">Sesi PO terjadwal</h2>
            <p className="small muted">Buka-tutup otomatis, kuota per produk, estimasi ready.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
            <h2 className="h4">Tagihan DP &amp; pelunasan</h2>
            <p className="small muted">DP %, cicilan, pelunasan H-3. Pengingat terkirim lewat WA.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
                <rect width="5" height="5" x="3" y="3" rx="1" />
                <rect width="5" height="5" x="16" y="3" rx="1" />
                <rect width="5" height="5" x="3" y="16" rx="1" />
                <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
              </svg>
            </span>
            <h2 className="h4">VA &amp; QRIS</h2>
            <p className="small muted">Status lunas tercatat sendiri. Transfer manual tetap bisa.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
            </span>
            <h2 className="h4">Rekap produksi</h2>
            <p className="small muted">Jumlah per varian dari pesanan sah, ekspor Excel/PDF.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
            </span>
            <h2 className="h4">Notifikasi WhatsApp</h2>
            <p className="small muted">Konfirmasi pesanan, tagihan, dan pengingat otomatis.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18M3 15h18M9 3v18" />
              </svg>
            </span>
            <h2 className="h4">Import Excel</h2>
            <p className="small muted">Pindah dari spreadsheet lama dalam beberapa menit.</p>
          </article>
          <article className="card card--pad stack gap-3">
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
            <h2 className="h4">Laporan</h2>
            <p className="small muted">Omzet per periode, produk terlaris, reseller teratas.</p>
          </article>
        </div>
      </section>{' '}
      <section className="section section--alt">
        <div className="container grid grid-2" style={{ gap: '56px', alignItems: 'center' }}>
          <div className="stack gap-5">
            <span className="eyebrow">Harga per level</span>
            <h2 className="h1">Harga beda per level, tanpa salah hitung</h2>
            <p className="lead">
              Isi harga eceran, sisanya dihitung dari aturan potongan. Mau beda untuk satu reseller tertentu? Pakai
              harga khusus.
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
                <span>Aturan potongan nominal atau persen</span>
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
                <span>Diskon jumlah: makin banyak, makin murah</span>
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
                <span>Harga dikunci saat checkout</span>
              </li>
            </ul>
          </div>{' '}
          <div className="card card--raised" style={{ padding: '20px' }}>
            <h3 className="h4">Hampers Nastar Premium</h3>
            <div className="table-wrap mt-4">
              <table className="table table--compact">
                <thead>
                  <tr>
                    <th>Varian</th>
                    <th className="t-right">Agen</th>
                    <th className="t-right">Reseller</th>
                    <th className="t-right">Eceran</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="semibold">Toples 500 g</td>
                    <td className="t-right num">Rp 165.000</td>
                    <td className="t-right num">Rp 185.000</td>
                    <td className="t-right num">Rp 210.000</td>
                  </tr>
                  <tr>
                    <td className="semibold">Paket 3 toples</td>
                    <td className="t-right num">Rp 470.000</td>
                    <td className="t-right num">Rp 520.000</td>
                    <td className="t-right num">Rp 590.000</td>
                  </tr>
                  <tr>
                    <td className="semibold">Paket keluarga</td>
                    <td className="t-right num">Rp 720.000</td>
                    <td className="t-right num">Rp 790.000</td>
                    <td className="t-right num">Rp 880.000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="alert alert--note mt-4">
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
                <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                <circle cx="7.5" cy="7.5" r="1" />
              </svg>
              <span>Diskon jumlah: ≥ 10 paket, potong Rp 5.000 / paket</span>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="section">
        <div className="container grid grid-2" style={{ gap: '56px', alignItems: 'center' }}>
          <div className="card card--dark card--pad stack gap-4">
            <h3 className="h4">Tagihan PO-2B-0253</h3>
            <div className="timeline">
              <div className="timeline__item is-done">
                <span className="timeline__dot">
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
                <div className="grow row between wrap gap-2">
                  <span className="small semibold">Pesanan dibuat</span>
                  <span className="xs subtle">8 Mar, 10.11</span>
                </div>
              </div>
              <div className="timeline__item is-done">
                <span className="timeline__dot">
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
                <div className="grow row between wrap gap-2">
                  <span className="small semibold">DP 50% lunas · VA BCA</span>
                  <span className="xs subtle">8 Mar, 10.24</span>
                </div>
              </div>
              <div className="timeline__item is-current">
                <span className="timeline__dot">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <div className="grow row between wrap gap-2">
                  <span className="small semibold">Pengingat pelunasan via WA</span>
                  <span className="xs subtle">30 Mar, 09.00</span>
                </div>
              </div>
              <div className="timeline__item is-">
                <span className="timeline__dot">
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
                <div className="grow row between wrap gap-2">
                  <span className="small semibold">Pelunasan 50% jatuh tempo</span>
                  <span className="xs subtle">2 Apr, 23.59</span>
                </div>
              </div>
            </div>
          </div>{' '}
          <div className="stack gap-5">
            <span className="eyebrow">Tagihan otomatis</span>
            <h2 className="h1">DP masuk, status lunas sendiri</h2>
            <p className="lead">
              Reseller bayar lewat VA atau QRIS. Kamu tidak perlu cek mutasi bank atau minta bukti transfer lagi.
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
                <span>Pengingat otomatis sebelum jatuh tempo</span>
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
                <span>Batalkan otomatis pesanan tanpa DP</span>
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
                <span>Dana langsung ke rekening usaha kamu</span>
              </li>
            </ul>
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
