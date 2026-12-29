import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Laporan' };

export default function Page() {
  return (
    <AppShell
      active="Laporan"
      heading={<>Laporan</>}
      sub={<>Penjualan per periode, produk, dan mitra.</>}
      actions={
        <>
          <div className="segmented" role="tablist">
            <button role="tab" aria-selected="false">
              7 hari
            </button>
            <button role="tab" aria-selected="true">
              30 hari
            </button>
            <button role="tab" aria-selected="false">
              3 bulan
            </button>
            <button role="tab" aria-selected="false">
              Tahun ini
            </button>
          </div>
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
        </>
      }
    >
      {' '}
      <div className="grid grid-4 keep-2">
        <div className="card stat">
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
          <span className="stat__value">Rp 184,2 jt</span>
          <span className="stat__note t-success">↗ 18% vs periode lalu</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Pesanan</span>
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
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </span>
          </div>
          <span className="stat__value">248</span>
          <span className="stat__note t-success">↗ 31 pesanan</span>
        </div>
        <div className="card stat">
          <div className="row between">
            <span className="stat__label">Rata-rata pesanan</span>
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
          <span className="stat__value">Rp 742 rb</span>
          <span className="stat__note t-danger">↘ 4%</span>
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
          <span className="stat__note t-success">↗ 7 mitra</span>
        </div>
      </div>{' '}
      <div className="grid grid-2">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Produk terlaris</h3>
            </div>
          </div>
          <div className="card__body stack gap-4">
            <div className="stack gap-2">
              <div className="row between small">
                <span className="row gap-2">
                  <img
                    className="thumb"
                    style={{ width: '32px', height: '32px' }}
                    src="/assets/img/produk/gamis-alesha.webp"
                    alt="Gamis Alesha"
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <span className="semibold">Gamis Alesha</span>
                </span>
                <span className="num semibold">548 pcs</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="stack gap-2">
              <div className="row between small">
                <span className="row gap-2">
                  <img
                    className="thumb"
                    style={{ width: '32px', height: '32px' }}
                    src="/assets/img/produk/khimar-nadia.webp"
                    alt="Khimar Syar'i Nadia"
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <span className="semibold">Khimar Syar'i Nadia</span>
                </span>
                <span className="num semibold">196 pcs</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={36} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '35.76642335766424%' }} />
              </div>
            </div>
            <div className="stack gap-2">
              <div className="row between small">
                <span className="row gap-2">
                  <img
                    className="thumb"
                    style={{ width: '32px', height: '32px' }}
                    src="/assets/img/produk/set-zahwa.webp"
                    alt="Set Zahwa"
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <span className="semibold">Set Zahwa</span>
                </span>
                <span className="num semibold">88 pcs</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={16} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '16.05839416058394%' }} />
              </div>
            </div>
            <div className="stack gap-2">
              <div className="row between small">
                <span className="row gap-2">
                  <img
                    className="thumb"
                    style={{ width: '32px', height: '32px' }}
                    src="/assets/img/produk/pashmina-voal.webp"
                    alt="Pashmina Voal"
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <span className="semibold">Pashmina Voal</span>
                </span>
                <span className="num semibold">96 pcs</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={18} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '17.51824817518248%' }} />
              </div>
            </div>
            <div className="stack gap-2">
              <div className="row between small">
                <span className="row gap-2">
                  <img
                    className="thumb"
                    style={{ width: '32px', height: '32px' }}
                    src="/assets/img/produk/hampers-nastar.webp"
                    alt="Hampers Nastar Premium"
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <span className="semibold">Hampers Nastar Premium</span>
                </span>
                <span className="num semibold">132 pcs</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={24} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '24.087591240875913%' }} />
              </div>
            </div>
          </div>
        </section>{' '}
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Mitra teratas</h3>
            </div>
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Mitra</th>
                    <th className="t-right">Belanja</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="subtle">1</td>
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
                    <td className="t-right num semibold">Rp 186.400.000</td>
                  </tr>
                  <tr>
                    <td className="subtle">2</td>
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
                    <td className="t-right num semibold">Rp 48.200.000</td>
                  </tr>
                  <tr>
                    <td className="subtle">3</td>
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
                    <td className="t-right num semibold">Rp 21.700.000</td>
                  </tr>
                  <tr>
                    <td className="subtle">4</td>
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
                    <td className="t-right num semibold">Rp 8.950.000</td>
                  </tr>
                  <tr>
                    <td className="subtle">5</td>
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
                    <td className="t-right num semibold">Rp 31.200.000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
