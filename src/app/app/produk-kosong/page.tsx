import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Produk (kosong)' };

export default function Page() {
  return (
    <AppShell
      active="Produk"
      heading={<>Produk</>}
      sub={<>Belum ada produk</>}
      modals={
        <>
          <dialog className="modal modal--lg" id="m-import" aria-labelledby="m-import-title">
            {' '}
            <div className="modal__head">
              <span className="icon-box icon-box--success">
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
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-import-title">
                  Import produk dari Excel
                </h2>
                <p className="small muted">produk-koleksi-lebaran.xlsx · 24 baris dibaca</p>
              </div>
              <button className="modal__close" data-close="" aria-label="Tutup">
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
              </button>
            </div>{' '}
            <div className="modal__body">
              <div className="row wrap gap-2">
                <span className="badge badge--success">22 siap diimpor</span>
                <span className="badge badge--danger">2 perlu diperbaiki</span>
                <span className="badge">186 varian</span>
              </div>{' '}
              <div className="card card--flat table-wrap">
                <table className="table table--compact">
                  <thead>
                    <tr>
                      <th>Baris</th>
                      <th>Produk</th>
                      <th className="t-right">Harga Reseller</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{}}>
                      <td className="subtle">2</td>
                      <td className="semibold">Gamis Alesha</td>
                      <td className="t-right num">Rp 215.000</td>
                      <td>
                        <span className="row gap-1 xs semibold t-success">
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
                          Siap
                        </span>
                      </td>
                    </tr>
                    <tr style={{}}>
                      <td className="subtle">3</td>
                      <td className="semibold">Khimar Syar'i Nadia</td>
                      <td className="t-right num">Rp 105.000</td>
                      <td>
                        <span className="row gap-1 xs semibold t-success">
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
                          Siap
                        </span>
                      </td>
                    </tr>
                    <tr style={{ background: 'var(--danger-soft)' }}>
                      <td className="subtle">7</td>
                      <td className="semibold">Set Zahwa</td>
                      <td className="t-right num">—</td>
                      <td>
                        <span className="row gap-1 xs semibold t-danger">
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
                            <path d="M12 8v4M12 16h.01" />
                          </svg>
                          Harga Reseller kosong
                        </span>
                      </td>
                    </tr>
                    <tr style={{ background: 'var(--danger-soft)' }}>
                      <td className="subtle">15</td>
                      <td className="semibold">Gamis Kaila</td>
                      <td className="t-right num">Rp 22.900</td>
                      <td>
                        <span className="row gap-1 xs semibold t-danger">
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
                            <path d="M12 8v4M12 16h.01" />
                          </svg>
                          Di bawah harga Agen
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                  Baris bermasalah dilewati. Perbaiki di Excel lalu import ulang, atau edit manual setelahnya.
                </span>
              </div>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Batal</span>
              </button>
              <button
                className="btn btn--primary"
                type="button"
                data-close=""
                data-toast={'{"title":"22 produk diimpor"}'}
              >
                <span>Import 22 produk</span>
              </button>
            </div>{' '}
          </dialog>
        </>
      }
    >
      <section className="card card--flat">
        <div className="empty" style={{ padding: '72px 24px' }}>
          <div className="row" style={{ gap: '0' }}>
            <span
              style={{
                transform: 'rotate(-8deg) translateY(6px)',
                margin: '0 -10px',
                border: '4px solid #fff',
                borderRadius: '18px',
                boxShadow: 'var(--sh-md)',
                overflow: 'hidden',
                width: '110px',
              }}
            >
              <img src="/assets/img/produk/hampers-nastar.svg" alt="" loading="lazy" width="400" height="400" />
            </span>
            <span
              style={{
                transform: 'rotate(0deg) translateY(-8px)',
                margin: '0 -10px',
                border: '4px solid #fff',
                borderRadius: '18px',
                boxShadow: 'var(--sh-md)',
                overflow: 'hidden',
                width: '110px',
              }}
            >
              <img src="/assets/img/produk/gamis-alesha.svg" alt="" loading="lazy" width="400" height="400" />
            </span>
            <span
              style={{
                transform: 'rotate(8deg) translateY(6px)',
                margin: '0 -10px',
                border: '4px solid #fff',
                borderRadius: '18px',
                boxShadow: 'var(--sh-md)',
                overflow: 'hidden',
                width: '110px',
              }}
            >
              <img src="/assets/img/produk/serum-glow.svg" alt="" loading="lazy" width="400" height="400" />
            </span>
          </div>
          <h2 className="h2">Tambahkan produk pertamamu</h2>
          <p>
            Produk dengan varian (ukuran, warna, rasa) dan harga per level. Punya daftar di Excel? Import sekaligus.
          </p>
          <div className="row wrap center gap-3">
            <Link className="btn btn--primary" href="/app/produk-form">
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
              <span>Tambah produk</span>
            </Link>
            <button className="btn btn--secondary" type="button" data-open="m-import">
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
                <path d="m17 8-5-5-5 5M12 3v12" />
              </svg>
              <span>Import dari Excel</span>
            </button>
          </div>
          <span className="xs subtle row gap-2">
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
              <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
            </svg>
            Rata-rata UMKM selesai input 20 produk dalam 12 menit lewat import.
          </span>
        </div>
      </section>
    </AppShell>
  );
}
