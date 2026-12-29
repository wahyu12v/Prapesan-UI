import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Edit produk' };

export default function Page() {
  return (
    <AppShell
      active="Produk"
      heading={<>Gamis Alesha</>}
      crumbs={
        <>
          <Link href="/app/produk">Produk</Link>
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
          <span aria-current="page">Gamis Alesha</span>
        </>
      }
      headBadge={
        <>
          <span className="badge badge--success">Aktif</span>
        </>
      }
      actions={
        <>
          <Link className="btn btn--secondary" href="/toko/produk">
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
            <span>Pratinjau di toko</span>
          </Link>
          <button className="btn btn--primary" type="button" data-loading="Tersimpan">
            <span>Simpan perubahan</span>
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
      <div className="layout-aside">
        <div className="stack gap-6">
          {' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Informasi dasar</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <div className="field">
                <label className="label" htmlFor="f-nif8uk">
                  Nama produk
                </label>
                <input className="input" id="f-nif8uk" name="f-nif8uk" type="text" defaultValue="Gamis Alesha" />
              </div>
              <div className="grid grid-2" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-gdw5l5">
                    Kategori
                  </label>
                  <select className="select" id="f-gdw5l5" name="f-gdw5l5" defaultValue="Gamis">
                    <option>Gamis</option>
                    <option>Khimar</option>
                    <option>Hijab</option>
                    <option>Set</option>
                    <option>Hampers</option>
                    <option>Skincare</option>
                  </select>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-5l9u74">
                    Berat
                  </label>
                  <div className="input-group">
                    <input className="input" id="f-5l9u74" name="f-5l9u74" type="text" defaultValue="450" />
                    <span className="input-group__addon">gram</span>
                  </div>
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-99xlqg">
                  Deskripsi
                </label>
                <textarea
                  className="textarea"
                  id="f-99xlqg"
                  name="f-99xlqg"
                  defaultValue="Gamis katun rayon premium dengan kancing depan busui-friendly, saku kanan-kiri, dan karet di pergelangan tangan."
                />
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Varian</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <div className="field">
                <span className="label">Warna</span>
                <div className="chips">
                  <span className="chip is-active">
                    Dusty Rose{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    Sage{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    Navy{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    Mocca{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    Broken White{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <button className="chip" type="button">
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
                    Tambah
                  </button>
                </div>
              </div>
              <div className="field">
                <span className="label">Ukuran</span>
                <div className="chips">
                  <span className="chip is-active">
                    S{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    M{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    L{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span className="chip is-active">
                    XL{' '}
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
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <button className="chip" type="button">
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
                    Tambah
                  </button>
                </div>
              </div>
              <p className="xs subtle">5 warna × 4 ukuran = 20 varian</p>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Harga per level</h3>
                <span className="xs subtle">Harga eceran diisi, level lain dihitung otomatis dari aturan potongan</span>
              </div>
              <button className="btn btn--secondary btn--sm" type="button" data-open="m-khusus">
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
                <span>Harga khusus mitra</span>
              </button>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Ukuran</th>
                      <th className="t-right">Eceran</th>
                      <th className="t-right">Reseller</th>
                      <th className="t-right">Agen</th>
                      <th className="t-right">Distributor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="semibold">S</td>
                      <td className="t-right">
                        <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                          <span className="input-group__addon">Rp</span>
                          <input
                            className="input num"
                            style={{ height: '34px' }}
                            defaultValue="239.000"
                            aria-label="Harga eceran S"
                          />
                        </div>
                      </td>
                      <td className="t-right num">Rp 215.000</td>
                      <td className="t-right num">Rp 199.000</td>
                      <td className="t-right num">Rp 189.000</td>
                    </tr>
                    <tr>
                      <td className="semibold">M</td>
                      <td className="t-right">
                        <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                          <span className="input-group__addon">Rp</span>
                          <input
                            className="input num"
                            style={{ height: '34px' }}
                            defaultValue="239.000"
                            aria-label="Harga eceran M"
                          />
                        </div>
                      </td>
                      <td className="t-right num">Rp 215.000</td>
                      <td className="t-right num">Rp 199.000</td>
                      <td className="t-right num">Rp 189.000</td>
                    </tr>
                    <tr>
                      <td className="semibold">L</td>
                      <td className="t-right">
                        <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                          <span className="input-group__addon">Rp</span>
                          <input
                            className="input num"
                            style={{ height: '34px' }}
                            defaultValue="239.000"
                            aria-label="Harga eceran L"
                          />
                        </div>
                      </td>
                      <td className="t-right num">Rp 215.000</td>
                      <td className="t-right num">Rp 199.000</td>
                      <td className="t-right num">Rp 189.000</td>
                    </tr>
                    <tr>
                      <td className="semibold">XL</td>
                      <td className="t-right">
                        <div className="input-group" style={{ width: '150px', marginLeft: 'auto' }}>
                          <span className="input-group__addon">Rp</span>
                          <input
                            className="input num"
                            style={{ height: '34px' }}
                            defaultValue="249.000"
                            aria-label="Harga eceran XL"
                          />
                        </div>
                      </td>
                      <td className="t-right num">Rp 225.000</td>
                      <td className="t-right num">Rp 209.000</td>
                      <td className="t-right num">Rp 199.000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>{' '}
        </div>{' '}
        <div className="stack gap-6">
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Foto produk</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <img
                style={{ borderRadius: '12px' }}
                src="/assets/img/produk/gamis-alesha.webp"
                alt="Foto utama Gamis Alesha"
                loading="lazy"
                width="400"
                height="400"
              />
              <div className="grid grid-4 keep-2" style={{ gap: '8px' }}>
                <img
                  style={{ borderRadius: '10px' }}
                  src="/assets/img/produk/gamis-alesha.webp"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <img
                  style={{ borderRadius: '10px' }}
                  src="/assets/img/produk/gamis-raya.webp"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <img
                  style={{ borderRadius: '10px' }}
                  src="/assets/img/produk/gamis-kaila.webp"
                  alt=""
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <label
                  className="dropzone"
                  style={{ padding: '0', aspectRatio: '1', justifyContent: 'center', cursor: 'pointer' }}
                >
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
                    <path d="M5 12h14M12 5v14" />
                  </svg>
                  <input className="sr-only" type="file" accept="image/*" />
                </label>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Status &amp; tampilan</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <label className="switch">
                <input type="checkbox" role="switch" defaultChecked />
                <span>Tampil di katalog</span>
              </label>
              <label className="switch">
                <input type="checkbox" role="switch" defaultChecked />
                <span>Bisa dipesan di sesi PO</span>
              </label>
              <label className="switch">
                <input type="checkbox" role="switch" />
                <span>Tandai produk baru</span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
