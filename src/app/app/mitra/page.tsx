import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mitra' };

export default function Page() {
  return (
    <AppShell
      active="Mitra"
      heading={<>Mitra</>}
      sub={<>65 mitra · 2 menunggu persetujuan</>}
      actions={
        <>
          <button className="btn btn--secondary" type="button">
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
            <span>Ekspor</span>
          </button>
          <button className="btn btn--primary" type="button" data-open="m-undang">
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
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
            <span>Undang mitra</span>
          </button>
        </>
      }
      modals={
        <>
          <dialog className="modal" id="m-undang" aria-labelledby="m-undang-title">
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
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </span>
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-undang-title">
                  Undang mitra
                </h2>
                <p className="small muted">Kirim undangan lewat WhatsApp atau bagikan link.</p>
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
                <label className="label" htmlFor="f-rbe159">
                  Nomor WhatsApp
                </label>
                <div className="input-group">
                  <span className="input-group__addon">+62</span>
                  <input
                    className="input"
                    id="f-rbe159"
                    name="f-rbe159"
                    type="text"
                    placeholder="857 1234 9988, 813 2299 1100"
                  />
                </div>
                <span className="hint">Pisahkan dengan koma untuk beberapa nomor.</span>
              </div>
              <fieldset className="field" style={{ border: '0' }}>
                <legend className="label" style={{ marginBottom: '6px' }}>
                  Level saat bergabung
                </legend>
                <div className="chips" data-chip-group="single">
                  <button className="chip" type="button" aria-pressed="false">
                    Distributor
                  </button>
                  <button className="chip" type="button" aria-pressed="false">
                    Agen
                  </button>
                  <button className="chip is-active" type="button" aria-pressed="true">
                    Reseller
                  </button>
                  <button className="chip" type="button" aria-pressed="false">
                    Member
                  </button>
                </div>
              </fieldset>
              <div className="row between gap-3 card card--flat" style={{ padding: '10px 14px' }}>
                <span className="row gap-2 small truncate">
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
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  nurralabel.prapesan.id/gabung?l=reseller
                </span>
                <button
                  className="small semibold row gap-1"
                  data-copy="https://nurralabel.prapesan.id/gabung?l=reseller"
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
                    <rect width="14" height="14" x="8" y="8" rx="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  Salin
                </button>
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
                data-toast={'{"title":"2 undangan terkirim","desc":"via WhatsApp"}'}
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
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                <span>Kirim undangan</span>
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
            <input type="search" placeholder="Cari nama, kota, atau WA…" aria-label="Cari nama, kota, atau WA…" />
          </label>
          <div className="chips chips--scroll" data-chip-group="single">
            <button className="chip is-active" type="button" aria-pressed="true">
              Semua
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Distributor
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Agen
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Reseller
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Member
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Menunggu
            </button>
          </div>
        </div>{' '}
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Mitra</th>
                <th>Level</th>
                <th className="t-right">Pesanan</th>
                <th className="t-right">Total belanja</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar avatar--accent" aria-hidden="true">
                      TZ
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Toko Zahwa</span>
                      <span className="xs subtle">Medan</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--gold badge--plain">Distributor</span>
                </td>
                <td className="t-right num">14</td>
                <td className="t-right num semibold">Rp 186.400.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      AH
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Annisa Hijab</span>
                      <span className="xs subtle">Pekanbaru</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--primary badge--plain">Agen</span>
                </td>
                <td className="t-right num">9</td>
                <td className="t-right num semibold">Rp 48.200.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      NC
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Nisa Collection</span>
                      <span className="xs subtle">Bandung</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--plain">Reseller</span>
                </td>
                <td className="t-right num">11</td>
                <td className="t-right num semibold">Rp 21.700.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      BM
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Butik Mawar</span>
                      <span className="xs subtle">Padang</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--plain">Reseller</span>
                </td>
                <td className="t-right num">6</td>
                <td className="t-right num semibold">Rp 8.950.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      RU
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Rumah Gamis Ummi</span>
                      <span className="xs subtle">Makassar</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--primary badge--plain">Agen</span>
                </td>
                <td className="t-right num">7</td>
                <td className="t-right num semibold">Rp 31.200.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      HS
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Hanifa Shop</span>
                      <span className="xs subtle">Solo</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--plain">Reseller</span>
                </td>
                <td className="t-right num">4</td>
                <td className="t-right num semibold">Rp 6.300.000</td>
                <td>
                  <span className="badge badge--success">Aktif</span>
                </td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/mitra-detail"
                    aria-label="Lihat detail"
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      LS
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Laila Store</span>
                      <span className="xs subtle">Surabaya</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge--plain">Reseller</span>
                </td>
                <td className="t-right num">0</td>
                <td className="t-right num semibold">—</td>
                <td>
                  <span className="badge badge--warning">Menunggu</span>
                </td>
                <td>
                  <span className="row gap-2">
                    <button
                      className="btn btn--secondary btn--sm"
                      type="button"
                      data-toast={'{"title":"Pendaftaran ditolak","tone":"light"}'}
                    >
                      <span>Tolak</span>
                    </button>
                    <button
                      className="btn btn--primary btn--sm"
                      type="button"
                      data-toast={'{"title":"Laila Store disetujui","desc":"Masuk level Reseller"}'}
                    >
                      <span>Setujui</span>
                    </button>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="row between wrap gap-3" style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}>
          <span className="small muted">Menampilkan 1–7 dari 65</span>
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
    </AppShell>
  );
}
