import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Beranda' };

export default function Page() {
  return (
    <AppShell
      active="Beranda"
      heading={<>Assalamualaikum, Rina</>}
      sub={<>Senin, 8 Maret 2027 · PO Lebaran Batch 2 tutup 4 hari lagi</>}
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
              <path d="M5 12h14M12 5v14" />
            </svg>
            <span>Buka PO baru</span>
          </Link>
        </>
      }
    >
      {' '}
      <div className="grid grid-4 keep-2">
        <div data-owner-only="" className="card stat">
          <div className="row between">
            <span className="stat__label">Omzet bulan ini</span>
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
          <span className="stat__value" data-countup="184.2" data-prefix="Rp " data-suffix=" jt" data-decimals="1">
            Rp 184,2 jt
          </span>
          <span className="stat__note t-success">↗ 18% dari Februari</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">DP masuk</span>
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
          <span className="stat__value">Rp 96,5 jt</span>
          <span className="stat__note t-success">86% pesanan sudah DP</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Tagihan jatuh tempo</span>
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
          <span className="stat__value">23</span>
          <span className="stat__note t-warning">Rp 41,8 jt belum dibayar</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Mitra aktif</span>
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
          <span className="stat__note t-success">+7 mitra baru minggu ini</span>
        </div>
      </div>{' '}
      <div className="layout-aside">
        <section data-owner-only="" className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Omzet per minggu</h3>
              <span className="xs subtle">Pesanan dengan DP lunas, 8 minggu terakhir</span>
            </div>
            <span className="badge badge--gold">Minggu ini tertinggi</span>
          </div>
          <div className="card__body">
            <div className="chart" role="img" aria-label="Grafik omzet 8 minggu, tertinggi minggu ini Rp 41 juta">
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  18
                </span>
                <div className="chart__bar" style={{ height: '72px' }} />
                <span>11 Jan</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  24
                </span>
                <div className="chart__bar" style={{ height: '96px' }} />
                <span>18 Jan</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  21
                </span>
                <div className="chart__bar" style={{ height: '84px' }} />
                <span>25 Jan</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  29
                </span>
                <div className="chart__bar" style={{ height: '116px' }} />
                <span>1 Feb</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  34
                </span>
                <div className="chart__bar" style={{ height: '136px' }} />
                <span>8 Feb</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  38
                </span>
                <div className="chart__bar" style={{ height: '152px' }} />
                <span>15 Feb</span>
              </div>
              <div className="chart__col">
                <span className="num xs" style={{ color: 'var(--text)' }}>
                  36
                </span>
                <div className="chart__bar" style={{ height: '144px' }} />
                <span>22 Feb</span>
              </div>
              <div className="chart__col is-active">
                <span className="num xs strong" style={{ color: 'var(--text)' }}>
                  41
                </span>
                <div className="chart__bar" style={{ height: '164px' }} />
                <span>1 Mar</span>
              </div>
            </div>
          </div>
        </section>{' '}
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">PO berjalan</h3>
            </div>
            <Link className="card-link" href="/app/sesi-po">
              Lihat semua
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
          </div>
          <div className="card__body stack gap-3">
            <Link
              className="card card--flat stack gap-2"
              href="/app/sesi-po-detail"
              style={{ padding: '14px', background: 'var(--surface-2)' }}
            >
              <div className="row between gap-2">
                <span className="small semibold">PO Lebaran · Batch 2</span>
                <span className="badge badge--success">Dibuka</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={83} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '83.2%' }} />
              </div>
              <div className="row between xs subtle">
                <span className="num">832 / 1.000 pcs</span>
                <span>1 – 12 Mar</span>
              </div>
            </Link>
            <Link
              className="card card--flat stack gap-2"
              href="/app/sesi-po-detail"
              style={{ padding: '14px', background: 'var(--surface-2)' }}
            >
              <div className="row between gap-2">
                <span className="small semibold">Hijab Voal Restock</span>
                <span className="badge badge--success">Dibuka</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={24} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '24%' }} />
              </div>
              <div className="row between xs subtle">
                <span className="num">96 / 400 pcs</span>
                <span>1 – 20 Mar</span>
              </div>
            </Link>
            <Link
              className="card card--flat stack gap-2"
              href="/app/sesi-po-detail"
              style={{ padding: '14px', background: 'var(--surface-2)' }}
            >
              <div className="row between gap-2">
                <span className="small semibold">Hampers Lebaran</span>
                <span className="badge badge--info">Dijadwalkan</span>
              </div>
              <div
                className="progress progress--gold"
                role="progressbar"
                aria-valuenow={0}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="progress__bar" style={{ width: '0%' }} />
              </div>
              <div className="row between xs subtle">
                <span className="num">0 / 200 pcs</span>
                <span>15 – 25 Mar</span>
              </div>
            </Link>
          </div>
        </section>
      </div>{' '}
      <div className="layout-aside">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Pesanan terbaru</h3>
            </div>
            <Link className="card-link" href="/app/pesanan">
              Lihat semua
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
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>No. pesanan</th>
                    <th>Mitra</th>
                    <th className="t-right">Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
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
                    <td className="t-right num semibold">Rp 2.122.000</td>
                    <td>
                      <span className="badge badge--success">DP lunas</span>
                    </td>
                  </tr>
                  <tr>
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
                    <td className="t-right num semibold">Rp 1.890.000</td>
                    <td>
                      <span className="badge badge--success">DP lunas</span>
                    </td>
                  </tr>
                  <tr>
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
                    <td className="t-right num semibold">Rp 7.560.000</td>
                    <td>
                      <span className="badge badge--warning">Menunggu DP</span>
                    </td>
                  </tr>
                  <tr>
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
                    <td className="t-right num semibold">Rp 24.300.000</td>
                    <td>
                      <span className="badge badge--info">Cek bukti</span>
                    </td>
                  </tr>
                  <tr>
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
                    <td className="t-right num semibold">Rp 945.000</td>
                    <td>
                      <span className="badge badge--success">Lunas</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>{' '}
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Perlu tindakan</h3>
            </div>
          </div>
          <div className="card__body stack gap-2">
            <Link
              className="row gap-3 hover-muted"
              href="/app/tagihan"
              style={{ padding: '10px', borderRadius: '12px' }}
            >
              <span className="icon-box icon-box--info icon-box--sm icon-box--round">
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
              <div className="grow">
                <div className="small semibold">5 bukti transfer</div>
                <div className="xs subtle">menunggu konfirmasi</div>
              </div>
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
            <Link
              className="row gap-3 hover-muted"
              href="/app/tagihan"
              style={{ padding: '10px', borderRadius: '12px' }}
            >
              <span className="icon-box icon-box--warning icon-box--sm icon-box--round">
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
              <div className="grow">
                <div className="small semibold">3 tagihan jatuh tempo</div>
                <div className="xs subtle">hari ini, Rp 8,4 jt</div>
              </div>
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
            <Link className="row gap-3 hover-muted" href="/app/mitra" style={{ padding: '10px', borderRadius: '12px' }}>
              <span className="icon-box icon-box--sm icon-box--round">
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
              </span>
              <div className="grow">
                <div className="small semibold">2 mitra baru</div>
                <div className="xs subtle">menunggu persetujuan</div>
              </div>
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
            <Link
              className="row gap-3 hover-muted"
              href="/app/produk"
              style={{ padding: '10px', borderRadius: '12px' }}
            >
              <span className="icon-box icon-box--danger icon-box--sm icon-box--round">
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
              <div className="grow">
                <div className="small semibold">Stok kuota hampir habis</div>
                <div className="xs subtle">Gamis Alesha sisa 52 pcs</div>
              </div>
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
          </div>
        </section>
      </div>
    </AppShell>
  );
}
