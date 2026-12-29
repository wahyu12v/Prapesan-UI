import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'PO Lebaran · Batch 2' };

export default function Page() {
  return (
    <AppShell
      active="Sesi PO"
      heading={<>PO Lebaran · Batch 2</>}
      sub={<>1 – 12 Mar 2027 · DP 50%, pelunasan H-3 sebelum ready 5 Apr</>}
      crumbs={
        <>
          <Link href="/app/sesi-po">Sesi PO</Link>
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
          <span aria-current="page">Lebaran Batch 2</span>
        </>
      }
      headBadge={
        <>
          <span className="badge badge--success">Dibuka</span>
        </>
      }
      actions={
        <>
          <button className="btn btn--secondary" type="button" data-copy="https://nurralabel.prapesan.id/po/lebaran-2">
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
            <span>Salin link</span>
          </button>
          <button className="btn btn--secondary" type="button" data-open="m-tutup-po">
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
              <rect width="18" height="11" x="3" y="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>Tutup PO</span>
          </button>
          <Link className="btn btn--primary" href="/app/sesi-po-baru">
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
            <span>Edit sesi</span>
          </Link>
        </>
      }
      modals={
        <>
          <dialog className="modal" id="m-tutup-po" aria-labelledby="m-tutup-po-title">
            {' '}
            <div className="modal__head">
              <span className="icon-box icon-box--warning">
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              </span>
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-tutup-po-title">
                  Tutup PO Lebaran · Batch 2 sekarang?
                </h2>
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
              <p className="small muted">PO dijadwalkan tutup 12 Mar 23.59. Menutup lebih awal akan:</p>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                  <span>Menghentikan pesanan baru dari 63 mitra</span>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                  <span>Membatalkan 41 pesanan yang belum bayar DP</span>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                  <span>Mengunci rekap produksi dari pesanan sah</span>
                </li>
              </ul>
              <label className="check">
                <input type="checkbox" defaultChecked />
                <span>Kirim pemberitahuan WhatsApp ke semua mitra</span>
              </label>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Batal</span>
              </button>
              <button data-act="session-close"
                className="btn btn--primary"
                type="button"
                data-close=""
              >
                <span>Ya, tutup PO sekarang</span>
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
            <span className="stat__label">Terpesan</span>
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
          <span className="stat__value">832 pcs</span>
          <span className="stat__note t-muted">dari kuota 1.000</span>
        </div>
        <div data-owner-only="" className="card stat">
          <div className="row between">
            <span className="stat__label">Omzet</span>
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
                <path d="M3 3v18h18" />
                <path d="M18 17V9M13 17V5M8 17v-3" />
              </svg>
            </span>
          </div>
          <span className="stat__value">Rp 157,9 jt</span>
          <span className="stat__note t-success">DP masuk Rp 64,1 jt</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Mitra memesan</span>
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
          </div>
          <span className="stat__value">63</span>
          <span className="stat__note t-warning">41 belum bayar DP</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Tutup dalam</span>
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
          <span className="stat__value">4 hari</span>
          <span className="stat__note t-muted">Jumat 12 Mar, 23.59</span>
        </div>
      </div>{' '}
      <div className="layout-aside">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Produk &amp; kuota</h3>
            </div>
            <button data-act="session-add-product" className="btn btn--secondary btn--sm" type="button">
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
            </button>
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Produk</th>
                    <th>Kuota</th>
                    <th style={{ width: '30%' }}>Progres</th>
                    <th className="t-right" data-owner-only="">Omzet</th>
                    <th />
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
                        <div className="cell-user__meta">
                          <span className="semibold">Gamis Alesha</span>
                          <span className="xs subtle">5 warna × 4 ukuran</span>
                        </div>
                      </div>
                    </td>
                    <td className="num">548 / 600</td>
                    <td>
                      <div
                        className="progress progress--gold"
                        role="progressbar"
                        aria-valuenow={91}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="progress__bar" style={{ width: '91.33333333333333%' }} />
                      </div>
                    </td>
                    <td className="t-right num semibold" data-owner-only="">Rp 117,8 jt</td>
                    <td>
                      <button data-act="session-row" className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Opsi">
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
                      </button>
                    </td>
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
                        <div className="cell-user__meta">
                          <span className="semibold">Khimar Syar'i Nadia</span>
                          <span className="xs subtle">4 warna</span>
                        </div>
                      </div>
                    </td>
                    <td className="num">196 / 250</td>
                    <td>
                      <div
                        className="progress"
                        role="progressbar"
                        aria-valuenow={78}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="progress__bar" style={{ width: '78.4%' }} />
                      </div>
                    </td>
                    <td className="t-right num semibold" data-owner-only="">Rp 20,6 jt</td>
                    <td>
                      <button data-act="session-row" className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Opsi">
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
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell-user">
                        <img
                          className="thumb"
                          src="/assets/img/produk/set-zahwa.webp"
                          alt="Set Zahwa"
                          loading="lazy"
                          width="400"
                          height="400"
                        />
                        <div className="cell-user__meta">
                          <span className="semibold">Set Zahwa</span>
                          <span className="xs subtle">3 warna × 3 ukuran</span>
                        </div>
                      </div>
                    </td>
                    <td className="num">88 / 150</td>
                    <td>
                      <div
                        className="progress"
                        role="progressbar"
                        aria-valuenow={59}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="progress__bar" style={{ width: '58.666666666666664%' }} />
                      </div>
                    </td>
                    <td className="t-right num semibold" data-owner-only="">Rp 28,1 jt</td>
                    <td>
                      <button data-act="session-row" className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Opsi">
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
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell-user">
                        <img
                          className="thumb"
                          src="/assets/img/produk/pashmina-voal.webp"
                          alt="Pashmina Voal"
                          loading="lazy"
                          width="400"
                          height="400"
                        />
                        <div className="cell-user__meta">
                          <span className="semibold">Pashmina Voal</span>
                          <span className="xs subtle">12 warna</span>
                        </div>
                      </div>
                    </td>
                    <td className="num">96 / 400</td>
                    <td>
                      <div
                        className="progress"
                        role="progressbar"
                        aria-valuenow={24}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="progress__bar" style={{ width: '24%' }} />
                      </div>
                    </td>
                    <td className="t-right num semibold" data-owner-only="">Rp 3,7 jt</td>
                    <td>
                      <button data-act="session-row" className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Opsi">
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
                      </button>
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
                <h3 className="h4">Skema pembayaran</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <div className="kv">
                <span>DP</span>
                <span>50% saat checkout</span>
              </div>
              <div className="kv">
                <span>Batas bayar DP</span>
                <span>24 jam</span>
              </div>
              <div className="kv">
                <span>Pelunasan</span>
                <span>H-3 sebelum ready</span>
              </div>
              <div className="kv">
                <span>Metode</span>
                <span>VA, QRIS, transfer</span>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Link PO untuk mitra</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <div
                className="row gap-2 card card--flat"
                style={{ padding: '10px 12px', background: 'var(--surface-2)' }}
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
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span className="small truncate grow">nurralabel.prapesan.id/po/lebaran-2</span>
              </div>
              <button data-act="wa" data-text="PO Lebaran Batch 2 Nurra Label sudah dibuka! Pesan di sini ya Kak: https://nurralabel.prapesan.id/po/lebaran-2" className="btn btn--secondary btn--block" type="button">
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
                <span>Bagikan ke WhatsApp</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
