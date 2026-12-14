import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Katalog Nurra Label' };

export default function Page() {
  return (
    <StoreShell active="Katalog">
      {' '}
      <div className="card card--dark on-dark po-banner wrap" style={{ padding: '20px 24px' }}>
        <span className="icon-box icon-box--accent icon-box--lg">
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
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </span>
        <div className="grow" style={{ minWidth: '200px' }}>
          <div className="row gap-2">
            <span className="badge badge--gold">PO dibuka</span>
            <span className="xs" style={{ color: '#B8BFCC' }}>
              Ready estimasi 5 April
            </span>
          </div>
          <h1 className="h2 mt-2">PO Lebaran · Batch 2</h1>
          <p className="small" style={{ color: '#C9CFDA' }}>
            DP 50% saat checkout, pelunasan H-3 sebelum ready.
          </p>
        </div>
        <div className="stack gap-1" style={{ alignItems: 'flex-start' }}>
          <span className="xs" style={{ color: '#B8BFCC' }}>
            PO tutup dalam
          </span>
          <div className="countdown" data-countdown="327600" role="timer" aria-label="Sisa waktu PO">
            <span data-h="">96</span>:<span data-m="">00</span>:<span data-s="">00</span>
          </div>
        </div>
      </div>{' '}
      <div className="row wrap between gap-3">
        <label className="search" style={{ width: 'min(360px,100%)' }}>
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
          <input type="search" placeholder="Cari produk…" aria-label="Cari produk" data-filter-list="#grid" />
        </label>
        <div className="chips chips--scroll" data-chip-group="single">
          <button className="chip is-active" type="button" aria-pressed="true">
            Semua
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Gamis
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Khimar
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Hijab
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Set
          </button>
          <button className="chip" type="button" aria-pressed="false">
            Hampers
          </button>
        </div>
      </div>{' '}
      <div className="product-grid" id="grid">
        <div data-filter-item="gamis alesha">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img
                src="/assets/img/produk/gamis-alesha.svg"
                alt="Gamis Alesha"
                loading="lazy"
                width="400"
                height="400"
              />
              <span className="badge badge--gold">PO</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Gamis Alesha</span>
              <span className="xs subtle">5 warna × 4 ukuran</span>
              <span className="price-old mt-2">Rp 239.000</span>
              <span className="price">Rp 215.000</span>
              <div className="mt-2">
                <div
                  className="progress progress--gold"
                  role="progressbar"
                  aria-valuenow={91}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="progress__bar" style={{ width: '91.33333333333333%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 52</span>
            </div>
          </Link>
        </div>
        <div data-filter-item="khimar syar'i nadia">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img
                src="/assets/img/produk/khimar-nadia.svg"
                alt="Khimar Syar'i Nadia"
                loading="lazy"
                width="400"
                height="400"
              />
              <span className="badge badge--gold">PO</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Khimar Syar'i Nadia</span>
              <span className="xs subtle">4 warna</span>
              <span className="price-old mt-2">Rp 119.000</span>
              <span className="price">Rp 105.000</span>
              <div className="mt-2">
                <div className="progress" role="progressbar" aria-valuenow={78} aria-valuemin={0} aria-valuemax={100}>
                  <div className="progress__bar" style={{ width: '78.4%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 54</span>
            </div>
          </Link>
        </div>
        <div data-filter-item="set zahwa">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img src="/assets/img/produk/set-zahwa.svg" alt="Set Zahwa" loading="lazy" width="400" height="400" />
              <span className="badge badge--gold">PO</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Set Zahwa</span>
              <span className="xs subtle">3 warna × 3 ukuran</span>
              <span className="price-old mt-2">Rp 349.000</span>
              <span className="price">Rp 319.000</span>
              <div className="mt-2">
                <div className="progress" role="progressbar" aria-valuenow={59} aria-valuemin={0} aria-valuemax={100}>
                  <div className="progress__bar" style={{ width: '58.666666666666664%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 62</span>
            </div>
          </Link>
        </div>
        <div data-filter-item="pashmina voal">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img
                src="/assets/img/produk/pashmina-voal.svg"
                alt="Pashmina Voal"
                loading="lazy"
                width="400"
                height="400"
              />
              <span className="badge badge--gold">Ready</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Pashmina Voal</span>
              <span className="xs subtle">12 warna</span>
              <span className="price-old mt-2">Rp 45.000</span>
              <span className="price">Rp 39.000</span>
              <div className="mt-2">
                <div className="progress" role="progressbar" aria-valuenow={24} aria-valuemin={0} aria-valuemax={100}>
                  <div className="progress__bar" style={{ width: '24%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 304</span>
            </div>
          </Link>
        </div>
        <div data-filter-item="hampers nastar premium">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img
                src="/assets/img/produk/hampers-nastar.svg"
                alt="Hampers Nastar Premium"
                loading="lazy"
                width="400"
                height="400"
              />
              <span className="badge badge--gold">PO</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Hampers Nastar Premium</span>
              <span className="xs subtle">3 paket</span>
              <span className="price-old mt-2">Rp 210.000</span>
              <span className="price">Rp 185.000</span>
              <div className="mt-2">
                <div className="progress" role="progressbar" aria-valuenow={66} aria-valuemin={0} aria-valuemax={100}>
                  <div className="progress__bar" style={{ width: '66%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 68</span>
            </div>
          </Link>
        </div>
        <div data-filter-item="serum glow 20 ml">
          <Link className="product-card" href="/toko/produk">
            <div className="product-card__img">
              <img
                src="/assets/img/produk/serum-glow.svg"
                alt="Serum Glow 20 ml"
                loading="lazy"
                width="400"
                height="400"
              />
              <span className="badge badge--gold">PO</span>
            </div>
            <div className="product-card__body">
              <span className="small semibold truncate">Serum Glow 20 ml</span>
              <span className="xs subtle">1 varian</span>
              <span className="price-old mt-2">Rp 89.000</span>
              <span className="price">Rp 72.000</span>
              <div className="mt-2">
                <div className="progress" role="progressbar" aria-valuenow={42} aria-valuemin={0} aria-valuemax={100}>
                  <div className="progress__bar" style={{ width: '42%' }} />
                </div>
              </div>
              <span className="xs subtle mt-1">Sisa kuota 290</span>
            </div>
          </Link>
        </div>
      </div>{' '}
      <p className="xs subtle t-center">
        Harga yang tampil adalah harga level Reseller kamu. Dibangun oleh selesaiin.web.id
      </p>
    </StoreShell>
  );
}
