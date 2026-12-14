import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Onboarding · Produk pertama' };

export default function Page() {
  return (
    <>
      <div className="onboard">
        <header className="onboard__top">
          <Link className="logo" href="/" aria-label="Prapesan, ke beranda">
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#14213D" />
              <path
                d="M11 25V9h6.2a5 5 0 0 1 0 10H11"
                fill="none"
                stroke="#F7F3EA"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="22.5" cy="23.5" r="3.4" fill="#F2B705" />
            </svg>
            <span>prapesan</span>
          </Link>
          <div className="row gap-3 hide-mobile">
            <span className="small muted">Langkah 3 dari 4</span>
            <div style={{ width: '160px' }}>
              <div
                className="progress"
                role="progressbar"
                aria-valuenow={75}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres setup"
              >
                <div className="progress__bar" style={{ width: '75%' }} />
              </div>
            </div>
          </div>
          <Link className="small semibold" href="/app">
            Lewati dulu
          </Link>
        </header>{' '}
        <main className="onboard__body">
          <nav className="steps" aria-label="Langkah setup">
            <Link className="step is-done" href="/onboarding-profil">
              <span className="step__num">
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
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Profil usaha</span>
                <span className="xs subtle">Nama, jenis usaha, kontak</span>
              </span>
            </Link>
            <Link className="step is-done" href="/onboarding-harga">
              <span className="step__num">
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
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Level harga</span>
                <span className="xs subtle">Agen, reseller, member</span>
              </span>
            </Link>
            <Link className="step is-current" href="/onboarding-produk" aria-current="step">
              <span className="step__num">3</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Produk pertama</span>
                <span className="xs subtle">Import Excel atau manual</span>
              </span>
            </Link>
            <Link className="step" href="/onboarding-mitra">
              <span className="step__num">4</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Undang mitra</span>
                <span className="xs subtle">Bagikan link toko</span>
              </span>
            </Link>
          </nav>{' '}
          <section className="card card--pad stack gap-6" style={{ padding: '32px' }}>
            <div className="stack gap-2">
              <h1 className="h1">Tambahkan produk pertama</h1>
              <p className="muted">Pilih cara paling cepat. Semua bisa diubah nanti.</p>
            </div>{' '}
            <div className="grid grid-2" style={{ gap: '12px' }}>
              <label className="option-card" style={{ position: 'relative' }}>
                <input type="radio" name="cara" defaultChecked />
                <span className="icon-box icon-box--dark">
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
                <span className="semibold mt-2">Import dari Excel</span>
                <span className="small muted">Paling cepat untuk banyak produk. Unduh template, isi, unggah.</span>
              </label>
              <label className="option-card" style={{ position: 'relative' }}>
                <input type="radio" name="cara" />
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
                    <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                  </svg>
                </span>
                <span className="semibold mt-2">Isi manual</span>
                <span className="small muted">Cocok kalau produk masih sedikit.</span>
              </label>
            </div>{' '}
            <label className="dropzone" style={{ cursor: 'pointer' }}>
              <svg
                className="ic ic-lg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m17 8-5-5-5 5M12 3v12" />
              </svg>
              <span className="semibold" style={{ color: 'var(--text)' }}>
                Tarik file Excel ke sini
              </span>
              <span className="small">atau klik untuk memilih · .xlsx / .csv</span>
              <input className="sr-only" type="file" accept=".xlsx,.csv" />
            </label>{' '}
            <div className="row between wrap gap-3 card card--flat" style={{ padding: '12px 16px' }}>
              <span className="icon-box icon-box--success icon-box--sm">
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
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </span>
              <div className="grow">
                <div className="small semibold">produk-koleksi-lebaran.xlsx</div>
                <div className="xs subtle">24 produk · 186 varian terbaca</div>
              </div>
              <span className="badge badge--success">Siap diimpor</span>
            </div>{' '}
            <a data-act="template-excel" className="small semibold row gap-2" href="#">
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
              Unduh template Excel
            </a>{' '}
            <div className="row between">
              <Link className="btn btn--secondary" href="/onboarding-harga">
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
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span>Kembali</span>
              </Link>
              <Link className="btn btn--primary" href="/onboarding-mitra">
                <span>Import 24 produk</span>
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
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
