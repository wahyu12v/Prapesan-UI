import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Annisa Hijab' };

export default function Page() {
  return (
    <AppShell
      active="Mitra"
      heading={<>Annisa Hijab</>}
      sub={<>Pekanbaru, Riau · mitra sejak Agustus 2026</>}
      crumbs={
        <>
          <Link href="/app/mitra">Mitra</Link>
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
          <span aria-current="page">Annisa Hijab</span>
        </>
      }
      headBadge={
        <>
          <span className="badge badge--primary badge--plain">Agen</span>
        </>
      }
      actions={
        <>
          <button data-act="wa" data-phone="6285712349988" data-text="Assalamualaikum Kak, ini Rina dari Nurra Label." className="btn btn--secondary" type="button">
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
            <span>Hubungi WA</span>
          </button>
          <button data-act="mitra-level" className="btn btn--primary" type="button">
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
            <span>Ubah level</span>
          </button>
        </>
      }
      modals={
        <>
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
        </>
      }
    >
      {' '}
      <div className="grid grid-4 keep-2">
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Total belanja</span>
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
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </span>
          </div>
          <span className="stat__value">Rp 48,2 jt</span>
          <span className="stat__note t-muted">9 pesanan</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Sisa tagihan</span>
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
          <span className="stat__value">Rp 3,8 jt</span>
          <span className="stat__note t-warning">DP jatuh tempo hari ini</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Rata-rata per PO</span>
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
                <path d="m7.5 4.27 9 5.15" />
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            </span>
          </div>
          <span className="stat__value">38 pcs</span>
          <span className="stat__note t-success">di atas syarat Agen (30)</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Ketepatan bayar</span>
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
          <span className="stat__value">89%</span>
          <span className="stat__note t-success">8 dari 9 tepat waktu</span>
        </div>
      </div>{' '}
      <div className="layout-aside">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Riwayat pesanan</h3>
            </div>
            <a data-act="export" data-scope="card" className="card-link" href="#">
              Ekspor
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
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Sesi</th>
                    <th className="t-right">Qty</th>
                    <th className="t-right">Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <Link className="semibold" href="/app/pesanan-detail">
                        PO-2B-0247
                      </Link>
                    </td>
                    <td className="muted">Lebaran B2</td>
                    <td className="t-right num">36</td>
                    <td className="t-right num semibold">Rp 7.560.000</td>
                    <td>
                      <span className="badge badge--warning">Menunggu DP</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <Link className="semibold" href="/app/pesanan-detail">
                        PO-1B-0181
                      </Link>
                    </td>
                    <td className="muted">Lebaran B1</td>
                    <td className="t-right num">42</td>
                    <td className="t-right num semibold">Rp 8.820.000</td>
                    <td>
                      <span className="badge badge--success">Selesai</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <Link className="semibold" href="/app/pesanan-detail">
                        PO-KJ-0093
                      </Link>
                    </td>
                    <td className="muted">Khimar Jan</td>
                    <td className="t-right num">30</td>
                    <td className="t-right num semibold">Rp 2.850.000</td>
                    <td>
                      <span className="badge badge--success">Selesai</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <Link className="semibold" href="/app/pesanan-detail">
                        PO-PS-0051
                      </Link>
                    </td>
                    <td className="muted">Pashmina Des</td>
                    <td className="t-right num">60</td>
                    <td className="t-right num semibold">Rp 2.340.000</td>
                    <td>
                      <span className="badge badge--success">Selesai</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>{' '}
        <div className="stack gap-6">
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Kontak &amp; alamat</h3>
              </div>
            </div>
            <div className="card__body stack gap-3 small">
              <span className="row gap-2">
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                0812 •••• 3321
              </span>
              <span className="row start gap-2">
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
                  <path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Jl. Tuanku Tambusai No. 21, Pekanbaru
              </span>
              <span className="row gap-2">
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
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                PIC: Annisa Putri
              </span>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Harga khusus</h3>
              </div>
              <button className="card-link" data-open="m-khusus">
                Tambah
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
              </button>
            </div>
            <div className="card__body">
              <div
                className="row between card card--flat"
                style={{ padding: '12px 14px', background: 'var(--surface-2)' }}
              >
                <div>
                  <div className="small semibold">Khimar Syar'i Nadia</div>
                  <div className="xs subtle">Agen Rp 95.000 → khusus</div>
                </div>
                <span className="price num">Rp 92.000</span>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Catatan internal</h3>
              </div>
            </div>
            <div className="card__body stack gap-2">
              <p className="small muted">Biasanya bayar pelunasan via QRIS malam hari. Minta kirim pakai J&amp;T.</p>
              <span className="xs subtle">Sarah · 2 Mar</span>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
