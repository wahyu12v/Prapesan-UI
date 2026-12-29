import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Gamis Alesha' };

export default function Page() {
  return (
    <StoreShell
      active="Katalog"
      back="/toko"
      heading={<>Gamis Alesha</>}
      sub={<>PO Lebaran · Batch 2</>}
      modals={
        <>
          <dialog className="sheet" id="s-varian" aria-labelledby="s-varian-title">
            <span className="sheet__handle" aria-hidden="true" />
            <div className="row between gap-3" style={{ marginBottom: '14px' }}>
              <h2 className="h3" id="s-varian-title">
                Pilih varian &amp; jumlah
              </h2>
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
            </div>
            <div className="row gap-3">
              <img
                className="thumb"
                src="/assets/img/produk/gamis-alesha.webp"
                alt=""
                loading="lazy"
                width="400"
                height="400"
              />
              <div>
                <div className="semibold">Gamis Alesha · Dusty Rose</div>
                <div className="price">
                  Rp 215.000 <span className="xs subtle">/ pcs</span>
                </div>
              </div>
            </div>{' '}
            <div className="stack gap-3">
              <div className="row between">
                <span className="semibold">S</span>
                <div className="qty" data-qty="">
                  <button type="button" aria-label="Kurangi">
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
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <input type="number" defaultValue="2" min="0" max="999" aria-label="Jumlah ukuran S" />
                  <button type="button" aria-label="Tambah">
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
              </div>
              <div className="row between">
                <span className="semibold">M</span>
                <div className="qty" data-qty="">
                  <button type="button" aria-label="Kurangi">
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
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <input type="number" defaultValue="4" min="0" max="999" aria-label="Jumlah ukuran M" />
                  <button type="button" aria-label="Tambah">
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
              </div>
              <div className="row between">
                <span className="semibold">L</span>
                <div className="qty" data-qty="">
                  <button type="button" aria-label="Kurangi">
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
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <input type="number" defaultValue="4" min="0" max="999" aria-label="Jumlah ukuran L" />
                  <button type="button" aria-label="Tambah">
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
              </div>
              <div className="row between">
                <span className="semibold">
                  XL <span className="xs subtle">+Rp 10.000</span>
                </span>
                <div className="qty" data-qty="">
                  <button type="button" aria-label="Kurangi">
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
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <input type="number" defaultValue="2" min="0" max="999" aria-label="Jumlah ukuran XL" />
                  <button type="button" aria-label="Tambah">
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
              </div>
            </div>{' '}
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
              <span>Tambah 0 pcs lagi untuk diskon jumlah ≥ 12 pcs (Rp 5.000/pcs). Sudah tercapai!</span>
            </div>{' '}
            <Link className="btn btn--primary btn--lg btn--block" href="/toko/keranjang">
              <span>Masukkan 12 pcs ke keranjang · Rp 2.530.000</span>
            </Link>
          </dialog>
        </>
      }
    >
      {' '}
      <div className="pdp">
        <div className="stack gap-3">
          <div className="pdp__img">
            <img
              src="/assets/img/produk/gamis-alesha.webp"
              alt="Gamis Alesha warna Dusty Rose"
              loading="lazy"
              width="400"
              height="400"
            />
          </div>
          <div className="grid grid-4 keep-2" style={{ gap: '8px' }}>
            <button
              className="pdp__img"
              style={{ borderRadius: '12px', outline: '2px solid var(--primary)', outlineOffset: '2px' }}
              aria-label="Foto 1"
            >
              <img src="/assets/img/produk/gamis-alesha.webp" alt="" loading="lazy" width="400" height="400" />
            </button>
            <button className="pdp__img" style={{ borderRadius: '12px' }} aria-label="Foto 2">
              <img src="/assets/img/produk/gamis-raya.webp" alt="" loading="lazy" width="400" height="400" />
            </button>
            <button className="pdp__img" style={{ borderRadius: '12px' }} aria-label="Foto 3">
              <img src="/assets/img/produk/gamis-kaila.webp" alt="" loading="lazy" width="400" height="400" />
            </button>
            <button className="pdp__img" style={{ borderRadius: '12px' }} aria-label="Foto 4">
              <img src="/assets/img/produk/set-zahwa.webp" alt="" loading="lazy" width="400" height="400" />
            </button>
          </div>
        </div>{' '}
        <div className="stack gap-5">
          <div className="stack gap-2">
            <div className="row gap-2">
              <span className="badge badge--gold">Terlaris</span>
              <span className="badge">PO · ready 5 Apr</span>
            </div>
            <h1 className="h1">Gamis Alesha</h1>
            <p className="muted">Katun rayon premium, busui-friendly, saku kanan-kiri, karet di pergelangan.</p>
          </div>{' '}
          <div
            className="card card--flat stack gap-2"
            style={{ padding: '16px 18px', background: 'var(--c-blue-50)', borderColor: '#B7D0FF' }}
          >
            <span className="xs semibold" style={{ color: 'var(--c-blue-600)' }}>
              HARGA RESELLER KAMU
            </span>
            <div className="row gap-3">
              <span className="h1 price">Rp 215.000</span>
              <span className="price-old">Rp 239.000</span>
            </div>
            <span className="xs muted">Diskon jumlah ≥ 12 pcs: potong Rp 5.000/pcs</span>
          </div>{' '}
          <fieldset className="field" style={{ border: '0' }}>
            <legend className="label" style={{ marginBottom: '8px' }}>
              Warna: <span className="muted">Dusty Rose</span>
            </legend>
            <div className="row gap-3">
              <label title="Dusty Rose">
                <input className="sr-only" type="radio" name="w" defaultChecked aria-label="Dusty Rose" />
                <span className="swatch" style={{ background: '#C98C9A' }} />
              </label>
              <label title="Sage">
                <input className="sr-only" type="radio" name="w" aria-label="Sage" />
                <span className="swatch" style={{ background: '#9DB09A' }} />
              </label>
              <label title="Navy">
                <input className="sr-only" type="radio" name="w" aria-label="Navy" />
                <span className="swatch" style={{ background: '#2F3B5C' }} />
              </label>
              <label title="Mocca">
                <input className="sr-only" type="radio" name="w" aria-label="Mocca" />
                <span className="swatch" style={{ background: '#A47E62' }} />
              </label>
              <label title="Broken White">
                <input className="sr-only" type="radio" name="w" aria-label="Broken White" />
                <span className="swatch" style={{ background: '#EAEEF5' }} />
              </label>
            </div>
          </fieldset>{' '}
          <fieldset className="field" style={{ border: '0' }}>
            <legend className="label" style={{ marginBottom: '8px' }}>
              Ukuran
            </legend>
            <div className="chips" data-chip-group="single">
              <button className="chip" type="button" aria-pressed="false">
                S
              </button>
              <button className="chip is-active" type="button" aria-pressed="true">
                M
              </button>
              <button className="chip" type="button" aria-pressed="false">
                L
              </button>
              <button className="chip" type="button" aria-pressed="false">
                XL
              </button>
            </div>
            <a data-act="size-chart" className="xs semibold mt-2 row gap-1" href="#">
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
              Lihat tabel ukuran
            </a>
          </fieldset>{' '}
          <div className="stack gap-2">
            <div
              className="progress progress--gold"
              role="progressbar"
              aria-valuenow={91}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Kuota terpakai"
            >
              <div className="progress__bar" style={{ width: '91.33333333333333%' }} />
            </div>
            <span className="xs subtle">548 dari 600 pcs sudah dipesan · sisa 52</span>
          </div>{' '}
          <div className="row gap-3 hide-mobile">
            <div className="qty" data-qty="">
              <button type="button" aria-label="Kurangi">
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
                  <path d="M5 12h14" />
                </svg>
              </button>
              <input type="number" defaultValue="6" min="0" max="999" aria-label="Jumlah" />
              <button type="button" aria-label="Tambah">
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
            <button
              className="btn btn--primary btn--lg grow"
              type="button"
              data-toast={'{"title":"Masuk keranjang","desc":"Gamis Alesha · 6 pcs"}'}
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
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span>Tambah ke keranjang</span>
            </button>
          </div>{' '}
          <div className="card card--flat stack gap-3" style={{ padding: '16px 18px' }}>
            <div className="kv">
              <span>Skema bayar</span>
              <span>DP 50% · pelunasan H-3</span>
            </div>
            <div className="kv">
              <span>Estimasi ready</span>
              <span>5 April 2027</span>
            </div>
            <div className="kv">
              <span>Berat</span>
              <span>450 g / pcs</span>
            </div>
          </div>
        </div>
      </div>{' '}
      <div className="sticky-bar show-mobile">
        <div className="grow">
          <div className="xs subtle">Harga reseller</div>
          <div className="price">Rp 215.000</div>
        </div>
        <button className="btn btn--primary btn--lg" type="button" data-open="s-varian">
          <span>Pilih varian</span>
        </button>
      </div>
    </StoreShell>
  );
}
