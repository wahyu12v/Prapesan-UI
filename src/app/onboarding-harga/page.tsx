import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Onboarding · Level harga' };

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
            <span className="small muted">Langkah 2 dari 4</span>
            <div style={{ width: '160px' }}>
              <div
                className="progress"
                role="progressbar"
                aria-valuenow={50}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres setup"
              >
                <div className="progress__bar" style={{ width: '50%' }} />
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
            <Link className="step is-current" href="/onboarding-harga" aria-current="step">
              <span className="step__num">2</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Level harga</span>
                <span className="xs subtle">Agen, reseller, member</span>
              </span>
            </Link>
            <Link className="step" href="/onboarding-produk">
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
              <h1 className="h1">Atur level harga</h1>
              <p className="muted">Level menentukan harga yang dilihat setiap mitra. Urutan dari harga termurah.</p>
            </div>{' '}
            <div className="card card--flat">
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Nama level</th>
                      <th>Potongan dari eceran</th>
                      <th>Syarat</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="subtle">1</td>
                      <td>
                        <input
                          className="input"
                          style={{ height: '38px', width: '150px' }}
                          defaultValue="Distributor"
                          aria-label="Nama level 1"
                        />
                      </td>
                      <td>
                        <div className="input-group" style={{ width: '170px' }}>
                          <span className="input-group__addon">− Rp</span>
                          <input
                            className="input"
                            style={{ height: '36px' }}
                            defaultValue="50.000"
                            aria-label="Potongan Distributor"
                          />
                        </div>
                      </td>
                      <td>
                        <span className="small muted">min. 100 pcs</span>
                      </td>
                      <td>
                        <button data-act="level-row-remove"
                          className="icon-btn"
                          aria-label="Hapus level Distributor"
                          style={{ width: '34px', height: '34px' }}
                        >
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="subtle">2</td>
                      <td>
                        <input
                          className="input"
                          style={{ height: '38px', width: '150px' }}
                          defaultValue="Agen"
                          aria-label="Nama level 2"
                        />
                      </td>
                      <td>
                        <div className="input-group" style={{ width: '170px' }}>
                          <span className="input-group__addon">− Rp</span>
                          <input
                            className="input"
                            style={{ height: '36px' }}
                            defaultValue="40.000"
                            aria-label="Potongan Agen"
                          />
                        </div>
                      </td>
                      <td>
                        <span className="small muted">min. 30 pcs</span>
                      </td>
                      <td>
                        <button data-act="level-row-remove"
                          className="icon-btn"
                          aria-label="Hapus level Agen"
                          style={{ width: '34px', height: '34px' }}
                        >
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="subtle">3</td>
                      <td>
                        <input
                          className="input"
                          style={{ height: '38px', width: '150px' }}
                          defaultValue="Reseller"
                          aria-label="Nama level 3"
                        />
                      </td>
                      <td>
                        <div className="input-group" style={{ width: '170px' }}>
                          <span className="input-group__addon">− Rp</span>
                          <input
                            className="input"
                            style={{ height: '36px' }}
                            defaultValue="24.000"
                            aria-label="Potongan Reseller"
                          />
                        </div>
                      </td>
                      <td>
                        <span className="small muted">min. 6 pcs</span>
                      </td>
                      <td>
                        <button data-act="level-row-remove"
                          className="icon-btn"
                          aria-label="Hapus level Reseller"
                          style={{ width: '34px', height: '34px' }}
                        >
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="subtle">4</td>
                      <td>
                        <input
                          className="input"
                          style={{ height: '38px', width: '150px' }}
                          defaultValue="Member"
                          aria-label="Nama level 4"
                        />
                      </td>
                      <td>
                        <div className="input-group" style={{ width: '170px' }}>
                          <span className="input-group__addon">− Rp</span>
                          <input
                            className="input"
                            style={{ height: '36px' }}
                            defaultValue="0"
                            aria-label="Potongan Member"
                          />
                        </div>
                      </td>
                      <td>
                        <span className="small muted">tanpa minimal</span>
                      </td>
                      <td>
                        <button data-act="level-row-remove"
                          className="icon-btn"
                          aria-label="Hapus level Member"
                          style={{ width: '34px', height: '34px' }}
                        >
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ padding: '12px 16px' }}>
                <button data-act="level-row-add" className="btn btn--ghost btn--sm" type="button">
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
                    <path d="M5 12h14M12 5v14" />
                  </svg>
                  <span>Tambah level</span>
                </button>
              </div>
            </div>{' '}
            <div className="alert alert--note">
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
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span>
                Contoh: harga eceran Rp 239.000 → Reseller Rp 215.000, Agen Rp 199.000, Distributor Rp 189.000.
              </span>
            </div>{' '}
            <div className="row between">
              <Link className="btn btn--secondary" href="/onboarding-profil">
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
              <Link className="btn btn--primary" href="/onboarding-produk">
                <span>Simpan &amp; lanjut</span>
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
