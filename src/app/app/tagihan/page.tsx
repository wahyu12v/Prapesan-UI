import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Tagihan' };

export default function Page() {
  return (
    <AppShell
      active="Tagihan"
      heading={<>Tagihan</>}
      sub={<>Invoice DP dan pelunasan untuk semua mitra.</>}
      actions={
        <>
          <button
            className="btn btn--secondary"
            type="button"
            data-toast={'{"title":"Pengingat terkirim ke 23 mitra"}'}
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
            <span>Kirim pengingat massal</span>
          </button>
        </>
      }
      modals={
        <>
          <dialog className="modal" id="m-bayar" aria-labelledby="m-bayar-title">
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
                  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                </svg>
              </span>
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-bayar-title">
                  Catat pembayaran manual
                </h2>
                <p className="small muted">INV-0390 · Annisa Hijab · DP 50%</p>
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
              <div
                className="row between card card--flat"
                style={{ padding: '12px 14px', background: 'var(--surface-2)' }}
              >
                <span className="small muted">Sisa tagihan</span>
                <span className="h4 num">Rp 3.780.000</span>
              </div>
              <div className="grid grid-2" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-5hbe1o">
                    Nominal diterima
                  </label>
                  <div className="input-group">
                    <span className="input-group__addon">Rp</span>
                    <input className="input" id="f-5hbe1o" name="f-5hbe1o" type="text" defaultValue="3.780.000" />
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-6csbm1">
                    Tanggal
                  </label>
                  <input className="input" id="f-6csbm1" name="f-6csbm1" type="date" defaultValue="2027-03-08" />
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-nzia51">
                  Metode
                </label>
                <select className="select" id="f-nzia51" name="f-nzia51">
                  <option>Transfer BCA 123-456-7890</option>
                  <option>Transfer Mandiri</option>
                  <option>Tunai</option>
                </select>
              </div>
              <label className="dropzone" style={{ padding: '20px', cursor: 'pointer' }}>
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
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" />
                </svg>
                <span className="small semibold" style={{ color: 'var(--text)' }}>
                  Unggah bukti transfer (opsional)
                </span>
                <input className="sr-only" type="file" accept="image/*" />
              </label>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Batal</span>
              </button>
              <button
                className="btn btn--primary"
                type="button"
                data-close=""
                data-toast={'{"title":"Pembayaran dicatat","desc":"INV-0390 · Annisa Hijab"}'}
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
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Tandai lunas</span>
              </button>
            </div>{' '}
          </dialog>
        </>
      }
    >
      {' '}
      <div className="grid grid-4 keep-2">
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Belum dibayar</span>
            <span className="icon-box icon-box--sm">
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
          </div>
          <span className="stat__value">Rp 41,8 jt</span>
          <span className="stat__note t-warning">23 tagihan</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Jatuh tempo hari ini</span>
            <span className="icon-box icon-box--sm">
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
            </span>
          </div>
          <span className="stat__value">Rp 8,4 jt</span>
          <span className="stat__note t-danger">3 tagihan</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Perlu dicek</span>
            <span className="icon-box icon-box--sm">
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
                <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>
          <span className="stat__value">5</span>
          <span className="stat__note t-muted">bukti transfer manual</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Lunas bulan ini</span>
            <span className="icon-box icon-box--sm">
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
          </div>
          <span className="stat__value">Rp 96,5 jt</span>
          <span className="stat__note t-success">162 tagihan</span>
        </div>
      </div>{' '}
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
            <input type="search" placeholder="Cari invoice atau mitra…" aria-label="Cari invoice atau mitra…" />
          </label>
          <div className="chips chips--scroll" data-chip-group="single">
            <button className="chip is-active" type="button" aria-pressed="true">
              Semua
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Belum dibayar
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Jatuh tempo
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Cek bukti
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Lunas
            </button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Mitra</th>
                <th>Jenis</th>
                <th className="t-right">Nominal</th>
                <th>Jatuh tempo</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="semibold">INV-0418</div>
                  <div className="xs subtle">PO-HV-0087</div>
                </td>
                <td>Nisa Collection</td>
                <td className="muted">DP 50%</td>
                <td className="t-right num semibold">Rp 408.000</td>
                <td className="small muted">Besok, 15.30</td>
                <td>
                  <span className="badge badge--warning">Belum dibayar</span>
                </td>
                <td>
                  <button className="btn btn--secondary btn--sm" type="button" data-open="m-bayar">
                    <span>Catat bayar</span>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="semibold">INV-0412</div>
                  <div className="xs subtle">PO-2B-0253</div>
                </td>
                <td>Nisa Collection</td>
                <td className="muted">DP 50%</td>
                <td className="t-right num semibold">Rp 1.061.000</td>
                <td className="small muted">8 Mar</td>
                <td>
                  <span className="badge badge--success">Lunas</span>
                </td>
                <td />
              </tr>
              <tr>
                <td>
                  <div className="semibold">INV-0399</div>
                  <div className="xs subtle">PO-2B-0246</div>
                </td>
                <td>Toko Zahwa</td>
                <td className="muted">DP 50%</td>
                <td className="t-right num semibold">Rp 12.150.000</td>
                <td className="small muted">8 Mar</td>
                <td>
                  <span className="badge badge--info">Cek bukti</span>
                </td>
                <td>
                  <button className="btn btn--secondary btn--sm" type="button" data-open="m-bayar">
                    <span>Catat bayar</span>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="semibold">INV-0390</div>
                  <div className="xs subtle">PO-2B-0247</div>
                </td>
                <td>Annisa Hijab</td>
                <td className="muted">DP 50%</td>
                <td className="t-right num semibold">Rp 3.780.000</td>
                <td className="small t-danger semibold">Hari ini, 23.59</td>
                <td>
                  <span className="badge badge--danger">Jatuh tempo</span>
                </td>
                <td>
                  <button className="btn btn--secondary btn--sm" type="button" data-open="m-bayar">
                    <span>Catat bayar</span>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="semibold">INV-0388</div>
                  <div className="xs subtle">PO-1B-0171</div>
                </td>
                <td>Rumah Gamis Ummi</td>
                <td className="muted">Pelunasan</td>
                <td className="t-right num semibold">Rp 3.135.000</td>
                <td className="small muted">2 Apr</td>
                <td>
                  <span className="badge badge--info">Terjadwal</span>
                </td>
                <td />
              </tr>
              <tr>
                <td>
                  <div className="semibold">INV-0381</div>
                  <div className="xs subtle">PO-1B-0166</div>
                </td>
                <td>Hanifa Shop</td>
                <td className="muted">Pelunasan</td>
                <td className="t-right num semibold">Rp 1.090.000</td>
                <td className="small muted">28 Feb</td>
                <td>
                  <span className="badge badge--success">Lunas</span>
                </td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
        <div className="row between wrap gap-3" style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}>
          <span className="small muted">Menampilkan 1–6 dari 214</span>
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
