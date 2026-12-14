import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Level harga' };

export default function Page() {
  return (
    <AppShell
      active="Level harga"
      heading={<>Level harga</>}
      sub={<>Atur harga untuk tiap level mitra. Berlaku ke semua produk kecuali yang punya harga khusus.</>}
      actions={
        <>
          <button data-act="level-add" className="btn btn--primary" type="button">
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
            <span>Tambah level</span>
          </button>
        </>
      }
    >
      {' '}
      <div className="layout-aside">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Aturan level</h3>
              <span className="xs subtle">Urut dari harga termurah</span>
            </div>
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Potongan dari eceran</th>
                    <th>Syarat</th>
                    <th className="t-right">Mitra</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="row gap-3">
                        <span className="icon-box icon-box--accent icon-box--sm">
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
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </span>
                        <span className="semibold">Distributor</span>
                      </span>
                    </td>
                    <td className="num">− Rp 50.000</td>
                    <td className="muted">min. 100 pcs / PO</td>
                    <td className="t-right num">4</td>
                    <td>
                      <button className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Edit Distributor">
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
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-3">
                        <span className="icon-box icon-box--accent icon-box--sm">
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
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </span>
                        <span className="semibold">Agen</span>
                      </span>
                    </td>
                    <td className="num">− Rp 40.000</td>
                    <td className="muted">min. 30 pcs / PO</td>
                    <td className="t-right num">13</td>
                    <td>
                      <button className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Edit Agen">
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
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-3">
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
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <span className="semibold">Reseller</span>
                      </span>
                    </td>
                    <td className="num">− Rp 24.000</td>
                    <td className="muted">min. 6 pcs / PO</td>
                    <td className="t-right num">38</td>
                    <td>
                      <button className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Edit Reseller">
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
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-3">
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
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <span className="semibold">Member</span>
                      </span>
                    </td>
                    <td className="num">Harga eceran</td>
                    <td className="muted">tanpa minimal</td>
                    <td className="t-right num">10</td>
                    <td>
                      <button className="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Edit Member">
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
                      </button>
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
              <h3 className="h4">Pratinjau harga</h3>
              <span className="xs subtle">Gamis Alesha · ukuran M</span>
            </div>
          </div>
          <div className="card__body stack gap-3">
            <div className="row between card card--flat" style={{ padding: '12px 14px' }}>
              <span className="small semibold">Eceran</span>
              <span className="price num">Rp 239.000</span>
            </div>
            <div
              className="row between card card--flat"
              style={{ padding: '12px 14px', background: 'var(--c-yellow-soft)', borderColor: '#F5D565' }}
            >
              <span className="small semibold">Reseller</span>
              <span className="price num">Rp 215.000</span>
            </div>
            <div className="row between card card--flat" style={{ padding: '12px 14px' }}>
              <span className="small semibold">Agen</span>
              <span className="price num">Rp 199.000</span>
            </div>
            <div className="row between card card--flat" style={{ padding: '12px 14px' }}>
              <span className="small semibold">Distributor</span>
              <span className="price num">Rp 189.000</span>
            </div>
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
                <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                <circle cx="7.5" cy="7.5" r="1" />
              </svg>
              <span>Diskon jumlah: beli ≥ 12 pcs, potong Rp 5.000/pcs untuk semua level.</span>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
