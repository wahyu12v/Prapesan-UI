import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Keranjang' };

export default function Page() {
  return (
    <StoreShell active="Keranjang" heading={<>Keranjang</>}>
      <h1 className="h1 hide-mobile">Keranjang</h1>{' '}
      <div className="layout-aside">
        <div className="stack gap-3">
          <article className="card row start gap-4" style={{ padding: '14px' }}>
            <img
              className="thumb"
              style={{ width: '84px', height: '84px' }}
              src="/assets/img/produk/gamis-alesha.svg"
              alt="Gamis Alesha"
              loading="lazy"
              width="400"
              height="400"
            />
            <div className="stack gap-1 grow">
              <div className="row between start gap-2">
                <span className="semibold">Gamis Alesha</span>
                <button
                  className="icon-btn"
                  style={{ width: '32px', height: '32px', border: '0' }}
                  aria-label="Hapus Gamis Alesha"
                  data-toast={'{"title":"Dihapus dari keranjang","tone":"light","action":"Urungkan"}'}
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
                    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  </svg>
                </button>
              </div>
              <span className="xs subtle">Dusty Rose · S2 M4 L4 XL2</span>
              <div className="row between wrap gap-2 mt-2">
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
                  <input type="number" defaultValue="12" min="0" max="999" aria-label="Jumlah Gamis Alesha" />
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
                <span className="price">Rp 2.520.000</span>
              </div>
            </div>
          </article>
          <article className="card row start gap-4" style={{ padding: '14px' }}>
            <img
              className="thumb"
              style={{ width: '84px', height: '84px' }}
              src="/assets/img/produk/khimar-nadia.svg"
              alt="Khimar Syar'i Nadia"
              loading="lazy"
              width="400"
              height="400"
            />
            <div className="stack gap-1 grow">
              <div className="row between start gap-2">
                <span className="semibold">Khimar Syar'i Nadia</span>
                <button
                  className="icon-btn"
                  style={{ width: '32px', height: '32px', border: '0' }}
                  aria-label="Hapus Khimar Syar'i Nadia"
                  data-toast={'{"title":"Dihapus dari keranjang","tone":"light","action":"Urungkan"}'}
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
                    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  </svg>
                </button>
              </div>
              <span className="xs subtle">Navy</span>
              <div className="row between wrap gap-2 mt-2">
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
                  <input type="number" defaultValue="6" min="0" max="999" aria-label="Jumlah Khimar Syar'i Nadia" />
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
                <span className="price">Rp 630.000</span>
              </div>
            </div>
          </article>
          <article className="card row start gap-4" style={{ padding: '14px' }}>
            <img
              className="thumb"
              style={{ width: '84px', height: '84px' }}
              src="/assets/img/produk/hampers-nastar.svg"
              alt="Hampers Nastar Premium"
              loading="lazy"
              width="400"
              height="400"
            />
            <div className="stack gap-1 grow">
              <div className="row between start gap-2">
                <span className="semibold">Hampers Nastar Premium</span>
                <button
                  className="icon-btn"
                  style={{ width: '32px', height: '32px', border: '0' }}
                  aria-label="Hapus Hampers Nastar Premium"
                  data-toast={'{"title":"Dihapus dari keranjang","tone":"light","action":"Urungkan"}'}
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
                    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  </svg>
                </button>
              </div>
              <span className="xs subtle">Toples 500 g</span>
              <div className="row between wrap gap-2 mt-2">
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
                  <input type="number" defaultValue="4" min="0" max="999" aria-label="Jumlah Hampers Nastar Premium" />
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
                <span className="price">Rp 740.000</span>
              </div>
            </div>
          </article>{' '}
          <div className="alert alert--success">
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
            <span>Diskon jumlah aktif untuk Gamis Alesha (≥ 12 pcs).</span>
          </div>
        </div>{' '}
        <section className="card card--raised">
          <div className="card__head">
            <h2 className="h4">Ringkasan</h2>
          </div>
          <div className="card__body stack gap-3">
            <div className="kv">
              <span>Subtotal (22 pcs)</span>
              <span>Rp 3.890.000</span>
            </div>
            <div className="kv">
              <span>Diskon jumlah</span>
              <span>− Rp 60.000</span>
            </div>
            <hr className="divider" />
            <div className="kv kv--total">
              <span>Total</span>
              <span>Rp 3.830.000</span>
            </div>
            <div className="kv">
              <span>
                <b>Bayar sekarang (DP 50%)</b>
              </span>
              <span>
                <b>Rp 1.915.000</b>
              </span>
            </div>
            <Link className="btn btn--primary btn--lg btn--block" href="/toko/checkout">
              <span>Lanjut ke checkout</span>
            </Link>
          </div>
        </section>
      </div>
    </StoreShell>
  );
}
