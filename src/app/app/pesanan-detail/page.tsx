import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'PO-2B-0246' };

export default function Page() {
  return (
    <AppShell
      active="Pesanan"
      heading={<>PO-2B-0246</>}
      sub={<>Toko Zahwa · Distributor · 7 Mar 2027, 21.03</>}
      crumbs={
        <>
          <Link href="/app/pesanan">Pesanan</Link>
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
          <span aria-current="page">PO-2B-0246</span>
        </>
      }
      headBadge={
        <>
          <span className="badge badge--info">Cek bukti</span>
        </>
      }
      actions={
        <>
          <button data-act="print-invoice" className="btn btn--secondary" type="button">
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
            <span>Cetak invoice</span>
          </button>
          <button className="btn btn--primary" type="button" data-loading="DP dikonfirmasi">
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
            <span>Konfirmasi DP</span>
          </button>
        </>
      }
    >
      {' '}
      <div className="layout-aside">
        <div className="stack gap-6">
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Item pesanan</h3>
                <span className="xs subtle">120 pcs dari 2 produk</span>
              </div>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th>Varian</th>
                      <th className="t-right">Qty</th>
                      <th className="t-right">Harga</th>
                      <th className="t-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/gamis-alesha.webp"
                            alt="Gamis Alesha"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <span className="semibold">Gamis Alesha</span>
                        </div>
                      </td>
                      <td className="muted">Dusty Rose · S–XL</td>
                      <td className="t-right num">48</td>
                      <td className="t-right num">Rp 189.000</td>
                      <td className="t-right num semibold">Rp 9.072.000</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/gamis-alesha.webp"
                            alt="Gamis Alesha"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <span className="semibold">Gamis Alesha</span>
                        </div>
                      </td>
                      <td className="muted">Sage · S–XL</td>
                      <td className="t-right num">32</td>
                      <td className="t-right num">Rp 189.000</td>
                      <td className="t-right num semibold">Rp 6.048.000</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/khimar-nadia.webp"
                            alt="Khimar Syar'i Nadia"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <span className="semibold">Khimar Syar'i Nadia</span>
                        </div>
                      </td>
                      <td className="muted">Navy, Hitam</td>
                      <td className="t-right num">40</td>
                      <td className="t-right num">Rp 69.200</td>
                      <td className="t-right num semibold">Rp 2.768.000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card__foot stack gap-2">
              <div className="kv">
                <span>Subtotal</span>
                <span>Rp 17.888.000</span>
              </div>
              <div className="kv">
                <span>Diskon jumlah (≥ 12 pcs)</span>
                <span>− Rp 600.000</span>
              </div>
              <div className="kv">
                <span>Ongkir · JNE Trucking</span>
                <span>Rp 7.012.000</span>
              </div>
              <hr className="divider" />
              <div className="kv kv--total">
                <span>Total</span>
                <span>Rp 24.300.000</span>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Bukti transfer DP</h3>
              </div>
              <span className="badge badge--info">Perlu dicek</span>
            </div>
            <div className="card__body grid grid-2" style={{ gap: '20px', alignItems: 'start' }}>
              <div className="dropzone" style={{ aspectRatio: '4/3', justifyContent: 'center' }}>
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
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" />
                </svg>
                <span className="small">bukti-transfer-bca.jpg</span>
              </div>
              <div className="stack gap-3">
                <div className="kv">
                  <span>Nominal tagihan</span>
                  <span>Rp 12.150.000</span>
                </div>
                <div className="kv">
                  <span>Nominal di bukti</span>
                  <span>
                    <span className="t-success semibold">Rp 12.150.000 · cocok</span>
                  </span>
                </div>
                <div className="kv">
                  <span>Rekening tujuan</span>
                  <span>BCA 123-456-7890</span>
                </div>
                <div className="kv">
                  <span>Waktu</span>
                  <span>7 Mar, 21.40</span>
                </div>
                <div className="row gap-3 mt-2">
                  <button data-act="order-reject" className="btn btn--danger btn--block" type="button">
                    <span>Tolak</span>
                  </button>
                  <button className="btn btn--primary btn--block" type="button" data-loading="Lunas">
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
                    <span>Konfirmasi lunas</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>{' '}
        <div className="stack gap-6">
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Status</h3>
              </div>
            </div>
            <div className="card__body">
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
                  <div>
                    <div className="small semibold">Pesanan dibuat</div>
                    <div className="xs subtle">7 Mar, 21.03</div>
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
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" />
                    </svg>
                  </span>
                  <div>
                    <div className="small semibold">Bukti DP diunggah</div>
                    <div className="xs subtle">7 Mar, 21.40</div>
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
                  <div>
                    <div className="small semibold">DP dikonfirmasi</div>
                    <div className="xs subtle">—</div>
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
                      <path d="m7.5 4.27 9 5.15" />
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </span>
                  <div>
                    <div className="small semibold">Produksi</div>
                    <div className="xs subtle">estimasi 25 Mar</div>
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
                      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                      <circle cx="17" cy="18" r="2" />
                      <circle cx="7" cy="18" r="2" />
                    </svg>
                  </span>
                  <div>
                    <div className="small semibold">Dikirim</div>
                    <div className="xs subtle">—</div>
                  </div>
                </div>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Pembayaran</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <div className="kv">
                <span>DP 50%</span>
                <span>Rp 12.150.000</span>
              </div>
              <div className="kv">
                <span>Pelunasan 50%</span>
                <span>Rp 12.150.000</span>
              </div>
              <div className="kv">
                <span>Jatuh tempo pelunasan</span>
                <span>2 Apr 2027</span>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Pengiriman</h3>
              </div>
            </div>
            <div className="card__body stack gap-2 small">
              <span className="semibold">Toko Zahwa · 0813 •••• 1100</span>
              <span className="muted">Jl. Gatot Subroto No. 88, Medan, Sumatera Utara 20112</span>
              <span className="row gap-2 muted">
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
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
                JNE Trucking · 54 kg
              </span>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
