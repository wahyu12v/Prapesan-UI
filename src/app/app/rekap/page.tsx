import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Rekap produksi' };

export default function Page() {
  return (
    <AppShell
      active="Rekap produksi"
      heading={<>Rekap produksi</>}
      sub={<>Dari pesanan dengan DP lunas · PO Lebaran Batch 2 · per 8 Mar 10.47</>}
      actions={
        <>
          <button className="btn btn--secondary" type="button" data-open="m-ekspor">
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
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
            </svg>
            <span>Ekspor PDF</span>
          </button>
          <button className="btn btn--primary" type="button" data-open="m-ekspor">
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
            <span>Ekspor Excel</span>
          </button>
        </>
      }
      modals={
        <>
          <dialog className="modal" id="m-ekspor" aria-labelledby="m-ekspor-title">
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5M12 15V3" />
                </svg>
              </span>
              <div className="stack gap-1">
                <h2 className="modal__title" id="m-ekspor-title">
                  Ekspor rekap produksi
                </h2>
                <p className="small muted">PO Lebaran · Batch 2 · 529 pcs Gamis Alesha</p>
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
              <div className="grid grid-2" style={{ gap: '12px' }}>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="fmt" defaultChecked />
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
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M3 9h18M3 15h18M9 3v18" />
                    </svg>
                  </span>
                  <span className="semibold">Excel (.xlsx)</span>
                  <span className="xs muted">Satu sheet per produk</span>
                </label>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="fmt" />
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
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
                    </svg>
                  </span>
                  <span className="semibold">PDF</span>
                  <span className="xs muted">Siap cetak untuk vendor</span>
                </label>
              </div>
              <span className="label">Sertakan</span>
              <div className="stack gap-3">
                <label className="check">
                  <input type="checkbox" defaultChecked />
                  <span>Matriks varian (ukuran × warna)</span>
                </label>
                <label className="check">
                  <input type="checkbox" defaultChecked />
                  <span>Daftar pesanan per mitra</span>
                </label>
                <label className="check">
                  <input type="checkbox" />
                  <span>Kebutuhan bahan (estimasi)</span>
                </label>
                <label className="check">
                  <input type="checkbox" />
                  <span>Harga &amp; nilai pesanan</span>
                </label>
              </div>
              <p className="xs subtle row gap-2">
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
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Tanpa harga, file aman dikirim ke vendor.
              </p>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Batal</span>
              </button>
              <button
                className="btn btn--primary"
                type="button"
                data-close=""
                data-toast={'{"title":"Rekap diunduh","desc":"rekap-lebaran-batch-2.xlsx"}'}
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5M12 15V3" />
                </svg>
                <span>Unduh Excel</span>
              </button>
            </div>{' '}
          </dialog>
        </>
      }
    >
      {' '}
      <div className="row wrap gap-3">
        <div className="field" style={{ width: '260px' }}>
          <select className="select" id="f-xc5zfb" name="f-xc5zfb">
            <option>Sesi: PO Lebaran · Batch 2</option>
            <option>Sesi: Hijab Voal Restock</option>
          </select>
        </div>
        <div className="chips chips--scroll" data-chip-group="single">
          <button className="chip is-active" type="button" aria-pressed="true">
            Gamis Alesha
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Khimar Syar'i Nadia
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Set Zahwa
          </button>
        </div>
      </div>{' '}
      <div className="layout-aside">
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Gamis Alesha · ukuran × warna</h3>
            </div>
            <span className="h3 num">529 pcs</span>
          </div>
          <div className="card__body" style={{ padding: '12px 0 0' }}>
            <div className="table-wrap">
              <table className="table table--grid">
                <thead>
                  <tr>
                    <th>Warna</th>
                    <th>S</th>
                    <th>M</th>
                    <th>L</th>
                    <th>XL</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#C98C9A',
                            border: '1px solid var(--border)',
                          }}
                        />
                        Dusty Rose
                      </span>
                    </td>
                    <td className="num">24</td>
                    <td className="num">56</td>
                    <td className="num">41</td>
                    <td className="num">30</td>
                    <td className="num strong">151</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#9DB09A',
                            border: '1px solid var(--border)',
                          }}
                        />
                        Sage
                      </span>
                    </td>
                    <td className="num">18</td>
                    <td className="num">40</td>
                    <td className="num">44</td>
                    <td className="num">22</td>
                    <td className="num strong">124</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#2F3B5C',
                            border: '1px solid var(--border)',
                          }}
                        />
                        Navy
                      </span>
                    </td>
                    <td className="num">12</td>
                    <td className="num">31</td>
                    <td className="num">35</td>
                    <td className="num">19</td>
                    <td className="num strong">97</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#A47D5B',
                            border: '1px solid var(--border)',
                          }}
                        />
                        Mocca
                      </span>
                    </td>
                    <td className="num">20</td>
                    <td className="num">38</td>
                    <td className="num">29</td>
                    <td className="num">12</td>
                    <td className="num strong">99</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="row gap-2">
                        <i
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#E9E2D3',
                            border: '1px solid var(--border)',
                          }}
                        />
                        Broken White
                      </span>
                    </td>
                    <td className="num">9</td>
                    <td className="num">22</td>
                    <td className="num">18</td>
                    <td className="num">9</td>
                    <td className="num strong">58</td>
                  </tr>
                  <tr style={{ background: 'var(--c-yellow-soft)' }}>
                    <td className="strong">Total</td>
                    <td className="num strong">83</td>
                    <td className="num strong">187</td>
                    <td className="num strong">167</td>
                    <td className="num strong">92</td>
                    <td className="num strong">529</td>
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
                <h3 className="h4">Kebutuhan bahan</h3>
                <span className="xs subtle">Estimasi dari ukuran pola</span>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <div className="kv">
                <span>Katun rayon</span>
                <span>1.270 m</span>
              </div>
              <div className="kv">
                <span>Kancing</span>
                <span>4.232 pcs</span>
              </div>
              <div className="kv">
                <span>Label &amp; hangtag</span>
                <span>529 set</span>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Kirim ke konveksi</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <p className="small muted">Bagikan link rekap tanpa harga ke vendor produksi.</p>
              <button
                className="btn btn--secondary btn--block"
                type="button"
                data-copy="https://nurralabel.prapesan.id/rekap/v/8x2k"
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
                <span>Buat link vendor</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
