import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pesanan' };

export default function Page() {
  return (
    <AppShell
      active="Pesanan"
      heading={<>Pesanan</>}
      sub={<>Semua pesanan dari mitra, dengan status pembayaran terbaru.</>}
      actions={
        <>
          <button data-act="export" className="btn btn--secondary" type="button">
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
          <button data-act="order-new" className="btn btn--primary" type="button">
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
            <span>Pesanan manual</span>
          </button>
        </>
      }
    >
      <section className="card">
        <div className="tabs" role="tablist" data-tabs="">
          <button className="tab" role="tab" id="ps-t0" aria-controls="ps-p0" aria-selected="true">
            Semua <span className="count">248</span>
          </button>
          <button className="tab" role="tab" id="ps-t1" aria-controls="ps-p1" aria-selected="false" tabIndex={-1}>
            Menunggu DP <span className="count">41</span>
          </button>
          <button className="tab" role="tab" id="ps-t2" aria-controls="ps-p2" aria-selected="false" tabIndex={-1}>
            Cek bukti <span className="count">5</span>
          </button>
          <button className="tab" role="tab" id="ps-t3" aria-controls="ps-p3" aria-selected="false" tabIndex={-1}>
            DP lunas <span className="count">162</span>
          </button>
          <button className="tab" role="tab" id="ps-t4" aria-controls="ps-p4" aria-selected="false" tabIndex={-1}>
            Lunas <span className="count">31</span>
          </button>
          <button className="tab" role="tab" id="ps-t5" aria-controls="ps-p5" aria-selected="false" tabIndex={-1}>
            Batal <span className="count">9</span>
          </button>
        </div>{' '}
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
            <input type="search" placeholder="Cari no. pesanan atau mitra…" aria-label="Cari no. pesanan atau mitra…" />
          </label>
          <button data-act="session-menu" className="btn btn--secondary btn--sm" type="button">
            <span>Sesi: Lebaran Batch 2</span>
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <button data-act="filter" className="btn btn--secondary btn--sm" type="button">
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
        <div
          className="row gap-3 wrap"
          id="bulk"
          style={{ padding: '10px 16px', background: 'var(--c-yellow-soft)', borderBottom: '1px solid var(--border)' }}
          hidden
        >
          <span className="small semibold">
            <span data-selected-count="">0</span> pesanan dipilih
          </span>
          <button
            className="btn btn--secondary btn--sm"
            type="button"
            data-toast={'{"title":"Pengingat terkirim","desc":"via WhatsApp","tone":"light"}'}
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
            <span>Kirim pengingat</span>
          </button>
          <button data-act="print-labels" className="btn btn--secondary btn--sm" type="button">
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
            <span>Cetak label</span>
          </button>
        </div>{' '}
        <div className="table-wrap" id="ps-p0" role="tabpanel">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>
                  <label className="check">
                    <input type="checkbox" data-select-all="#bulk" aria-label="Pilih semua" />
                  </label>
                </th>
                <th>No. pesanan</th>
                <th>Mitra</th>
                <th className="t-right">Qty</th>
                <th className="t-right">Total</th>
                <th>Status</th>
                <th>Tanggal</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0253" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0253
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      NC
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Nisa Collection</span>
                      <span className="xs subtle">Reseller</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">12</td>
                <td className="t-right num semibold">Rp 2.122.000</td>
                <td>
                  <span className="badge badge--success">DP lunas</span>
                </td>
                <td className="muted small">8 Mar, 10.24</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0248" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0248
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      NC
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Nisa Collection</span>
                      <span className="xs subtle">Reseller</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">9</td>
                <td className="t-right num semibold">Rp 1.890.000</td>
                <td>
                  <span className="badge badge--success">DP lunas</span>
                </td>
                <td className="muted small">8 Mar, 10.42</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0247" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0247
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      AH
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Annisa Hijab</span>
                      <span className="xs subtle">Agen</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">36</td>
                <td className="t-right num semibold">Rp 7.560.000</td>
                <td>
                  <span className="badge badge--warning">Menunggu DP</span>
                </td>
                <td className="muted small">8 Mar, 09.15</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0246" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0246
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      TZ
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Toko Zahwa</span>
                      <span className="xs subtle">Distributor</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">120</td>
                <td className="t-right num semibold">Rp 24.300.000</td>
                <td>
                  <span className="badge badge--info">Cek bukti</span>
                </td>
                <td className="muted small">7 Mar, 21.03</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0245" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0245
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      BM
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Butik Mawar</span>
                      <span className="xs subtle">Reseller</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">5</td>
                <td className="t-right num semibold">Rp 945.000</td>
                <td>
                  <span className="badge badge--success">Lunas</span>
                </td>
                <td className="muted small">7 Mar, 19.50</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0244" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0244
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      RU
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Rumah Gamis Ummi</span>
                      <span className="xs subtle">Agen</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">30</td>
                <td className="t-right num semibold">Rp 6.270.000</td>
                <td>
                  <span className="badge badge--success">DP lunas</span>
                </td>
                <td className="muted small">7 Mar, 14.22</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0243" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0243
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      FO
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Fitri Outfit</span>
                      <span className="xs subtle">Member</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">2</td>
                <td className="t-right num semibold">Rp 478.000</td>
                <td>
                  <span className="badge badge--danger">Kedaluwarsa</span>
                </td>
                <td className="muted small">6 Mar, 08.10</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
                  <label className="check">
                    <input type="checkbox" aria-label="Pilih PO-2B-0242" />
                  </label>
                </td>
                <td>
                  <Link className="semibold" href="/app/pesanan-detail">
                    PO-2B-0242
                  </Link>
                </td>
                <td>
                  <div className="cell-user">
                    <span className="avatar" aria-hidden="true">
                      HS
                    </span>
                    <div className="cell-user__meta">
                      <span className="semibold">Hanifa Shop</span>
                      <span className="xs subtle">Reseller</span>
                    </div>
                  </div>
                </td>
                <td className="t-right num">10</td>
                <td className="t-right num semibold">Rp 2.180.000</td>
                <td>
                  <span className="badge badge--success">Lunas</span>
                </td>
                <td className="muted small">6 Mar, 07.48</td>
                <td>
                  <Link
                    className="icon-btn"
                    style={{ width: '32px', height: '32px', border: '0' }}
                    href="/app/pesanan-detail"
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
            </tbody>
          </table>
        </div>
        <div id="ps-p1" role="tabpanel" hidden>
          <div className="empty">
            <p>Daftar terfilter muncul di sini (contoh statis).</p>
          </div>
        </div>
        <div id="ps-p2" role="tabpanel" hidden>
          <div className="empty">
            <p>Daftar terfilter muncul di sini (contoh statis).</p>
          </div>
        </div>
        <div id="ps-p3" role="tabpanel" hidden>
          <div className="empty">
            <p>Daftar terfilter muncul di sini (contoh statis).</p>
          </div>
        </div>
        <div id="ps-p4" role="tabpanel" hidden>
          <div className="empty">
            <p>Daftar terfilter muncul di sini (contoh statis).</p>
          </div>
        </div>
        <div id="ps-p5" role="tabpanel" hidden>
          <div className="empty">
            <p>Daftar terfilter muncul di sini (contoh statis).</p>
          </div>
        </div>
        <div className="row between wrap gap-3" style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}>
          <span className="small muted">Menampilkan 1–8 dari 248</span>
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
