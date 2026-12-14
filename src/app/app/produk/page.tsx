import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Produk' };

export default function Page() {
  return (
    <AppShell
      active="Produk"
      heading={<>Produk</>}
      sub={<>8 produk · 186 varian</>}
      actions={
        <>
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
            <span>Import Excel</span>
          </button>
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
        </>
      }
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
          <dialog className="modal modal--sm" id="m-hapus" aria-labelledby="m-hapus-title">
            {' '}
            <div className="modal__head">
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-hapus-title" />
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
              <div className="stack gap-3" style={{ alignItems: 'center', textAlign: 'center', paddingTop: '8px' }}>
                <span className="icon-box icon-box--danger icon-box--lg icon-box--round">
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
                    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  </svg>
                </span>
                <h2 className="modal__title" id="m-hapus-title">
                  Hapus “Khimar Aisyah Jersey”?
                </h2>
                <p className="small muted">
                  Produk ini ada di 14 pesanan lama. Riwayat tetap tersimpan, tapi produk tidak bisa dipesan lagi. Ketik{' '}
                  <b>HAPUS</b> untuk konfirmasi.
                </p>
                <div className="field w-full">
                  <input
                    className="input"
                    id="f-zaf95d"
                    name="f-zaf95d"
                    type="text"
                    placeholder="HAPUS"
                    aria-label="Ketik HAPUS"
                  />
                </div>
              </div>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Arsipkan saja</span>
              </button>
              <button
                className="btn btn--danger"
                type="button"
                data-close=""
                data-toast={'{"title":"Produk dihapus","tone":"light","action":"Urungkan"}'}
              >
                <span>Hapus permanen</span>
              </button>
            </div>{' '}
          </dialog>
        </>
      }
    >
      <section className="card">
        <div className="toolbar">
          <label className="search" style={{ width: 'min(320px,100%)' }}>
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
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input type="search" placeholder="Cari produk…" aria-label="Cari produk…" />
          </label>
          <div className="chips chips--scroll" data-chip-group="single">
            <button className="chip is-active" type="button" aria-pressed="true">
              Semua
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Gamis
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Khimar
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Hijab
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Hampers
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Skincare
            </button>
          </div>
          <span className="grow" />
          <button className="btn btn--secondary btn--sm" type="button">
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
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
            </svg>
            <span>Filter</span>
          </button>
        </div>{' '}
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Produk</th>
                <th>Kategori</th>
                <th className="t-right">Eceran</th>
                <th className="t-right">Reseller</th>
                <th>Kuota terpakai</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/gamis-alesha.svg"
                      alt="Gamis Alesha"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Gamis Alesha
                      </Link>
                      <span className="xs subtle">5 warna × 4 ukuran</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Gamis</td>
                <td className="t-right num">Rp 239.000</td>
                <td className="t-right num semibold">Rp 215.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress progress--gold"
                      role="progressbar"
                      aria-valuenow={91}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '91.33333333333333%' }} />
                    </div>
                    <span className="xs subtle num">548 / 600</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Gamis Alesha"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/khimar-nadia.svg"
                      alt="Khimar Syar'i Nadia"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Khimar Syar'i Nadia
                      </Link>
                      <span className="xs subtle">4 warna</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Khimar</td>
                <td className="t-right num">Rp 119.000</td>
                <td className="t-right num semibold">Rp 105.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={78}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '78.4%' }} />
                    </div>
                    <span className="xs subtle num">196 / 250</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Khimar Syar'i Nadia"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/set-zahwa.svg"
                      alt="Set Zahwa"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Set Zahwa
                      </Link>
                      <span className="xs subtle">3 warna × 3 ukuran</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Set</td>
                <td className="t-right num">Rp 349.000</td>
                <td className="t-right num semibold">Rp 319.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={59}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '58.666666666666664%' }} />
                    </div>
                    <span className="xs subtle num">88 / 150</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Set Zahwa"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/pashmina-voal.svg"
                      alt="Pashmina Voal"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Pashmina Voal
                      </Link>
                      <span className="xs subtle">12 warna</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Hijab</td>
                <td className="t-right num">Rp 45.000</td>
                <td className="t-right num semibold">Rp 39.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={24}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '24%' }} />
                    </div>
                    <span className="xs subtle num">96 / 400</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Pashmina Voal"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/hampers-nastar.svg"
                      alt="Hampers Nastar Premium"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Hampers Nastar Premium
                      </Link>
                      <span className="xs subtle">3 paket</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Hampers</td>
                <td className="t-right num">Rp 210.000</td>
                <td className="t-right num semibold">Rp 185.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={66}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '66%' }} />
                    </div>
                    <span className="xs subtle num">132 / 200</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Hampers Nastar Premium"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/serum-glow.svg"
                      alt="Serum Glow 20 ml"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Serum Glow 20 ml
                      </Link>
                      <span className="xs subtle">1 varian</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Skincare</td>
                <td className="t-right num">Rp 89.000</td>
                <td className="t-right num semibold">Rp 72.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={42}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '42%' }} />
                    </div>
                    <span className="xs subtle num">210 / 500</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Serum Glow 20 ml"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/gamis-kaila.svg"
                      alt="Gamis Kaila Linen"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Gamis Kaila Linen
                      </Link>
                      <span className="xs subtle">4 warna × 4 ukuran</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Gamis</td>
                <td className="t-right num">Rp 259.000</td>
                <td className="t-right num semibold">Rp 229.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={0}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '0%' }} />
                    </div>
                    <span className="xs subtle num">0 / 200</span>
                  </div>
                </td>
                <td>
                  <span className="badge">Draf</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Gamis Kaila Linen"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <img
                      className="thumb"
                      src="/assets/img/produk/khimar-aisyah.svg"
                      alt="Khimar Aisyah Jersey"
                      loading="lazy"
                      width="400"
                      height="400"
                    />
                    <div className="cell-user__meta">
                      <Link className="semibold" href="/app/produk-form">
                        Khimar Aisyah Jersey
                      </Link>
                      <span className="xs subtle">6 warna</span>
                    </div>
                  </div>
                </td>
                <td className="muted">Khimar</td>
                <td className="t-right num">Rp 99.000</td>
                <td className="t-right num semibold">Rp 85.000</td>
                <td style={{ minWidth: '160px' }}>
                  <div className="stack gap-1">
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={0}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="progress__bar" style={{ width: '0%' }} />
                    </div>
                    <span className="xs subtle num">0 / 300</span>
                  </div>
                </td>
                <td>
                  <span className="badge">Draf</span>
                </td>
                <td>
                  <details className="dropdown">
                    <summary
                      className="icon-btn"
                      style={{ width: '34px', height: '34px', border: '0' }}
                      aria-label="Opsi Khimar Aisyah Jersey"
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </summary>
                    <div className="dropdown__menu">
                      <Link className="dropdown__item" href="/app/produk-form">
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
                          <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
                        </svg>
                        Edit
                      </Link>
                      <a className="dropdown__item" href="#" data-open="m-khusus">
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
                        Harga khusus
                      </a>
                      <button className="dropdown__item dropdown__item--danger w-full" data-open="m-hapus">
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
                        Hapus
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="row between wrap gap-3" style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}>
          <span className="small muted">Menampilkan 1–8 dari 8</span>
          <nav className="pager" aria-label="Halaman">
            <a href="#" aria-label="Sebelumnya">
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
            </a>
            <a className="is-active" href="#" aria-current="page">
              1
            </a>
            <a href="#">2</a>
            <a href="#">3</a>
            <span>…</span>
            <a href="#">31</a>
            <a href="#" aria-label="Berikutnya">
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
          </nav>
        </div>
      </section>
      <dialog className="modal" id="m-khusus" aria-labelledby="m-khusus-title">
        {' '}
        <div className="modal__head">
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
              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
              <circle cx="7.5" cy="7.5" r="1" />
            </svg>
          </span>
          <div className="stack gap-1">
            <h2 className="modal__title" id="m-khusus-title">
              Harga khusus mitra
            </h2>
            <p className="small muted">Gamis Alesha · berlaku di atas harga level</p>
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
          <div className="field">
            <label className="label" htmlFor="f-vuvkwh">
              Mitra
            </label>
            <select className="select" id="f-vuvkwh" name="f-vuvkwh">
              <option>Toko Zahwa · Distributor</option>
              <option>Annisa Hijab · Agen</option>
              <option>Nisa Collection · Reseller</option>
            </select>
          </div>
          <div className="card card--flat table-wrap">
            <table className="table table--compact">
              <thead>
                <tr>
                  <th>Ukuran</th>
                  <th className="t-right">Harga level</th>
                  <th className="t-right">Harga khusus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="semibold">S – L</td>
                  <td className="t-right num muted">Rp 189.000</td>
                  <td className="t-right">
                    <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                      <span className="input-group__addon">Rp</span>
                      <input
                        className="input num"
                        style={{ height: '34px' }}
                        defaultValue="182.000"
                        aria-label="Harga khusus S – L"
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="semibold">XL</td>
                  <td className="t-right num muted">Rp 199.000</td>
                  <td className="t-right">
                    <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                      <span className="input-group__addon">Rp</span>
                      <input
                        className="input num"
                        style={{ height: '34px' }}
                        defaultValue="192.000"
                        aria-label="Harga khusus XL"
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid grid-2" style={{ gap: '16px' }}>
            <div className="field">
              <label className="label" htmlFor="f-k8arqc">
                Berlaku mulai
              </label>
              <input className="input" id="f-k8arqc" name="f-k8arqc" type="date" defaultValue="2027-03-08" />
            </div>
            <div className="field">
              <label className="label" htmlFor="f-4cokpu">
                Sampai <span className="opt">(opsional)</span>
              </label>
              <input className="input" id="f-4cokpu" name="f-4cokpu" type="date" />
            </div>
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
            data-toast={'{"title":"Harga khusus disimpan"}'}
          >
            <span>Simpan harga khusus</span>
          </button>
        </div>{' '}
      </dialog>
    </AppShell>
  );
}
