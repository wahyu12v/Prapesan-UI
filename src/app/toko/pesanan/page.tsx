import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pesanan saya' };

export default function Page() {
  return (
    <StoreShell active="Pesanan" heading={<>Pesanan saya</>}>
      <h1 className="h1">Pesanan saya</h1>
      <div className="tabs" role="tablist" data-tabs="">
        <button className="tab" role="tab" id="o-t0" aria-controls="o-p0" aria-selected="true">
          Berjalan <span className="count">3</span>
        </button>
        <button className="tab" role="tab" id="o-t1" aria-controls="o-p1" aria-selected="false" tabIndex={-1}>
          Selesai
        </button>
        <button className="tab" role="tab" id="o-t2" aria-controls="o-p2" aria-selected="false" tabIndex={-1}>
          Dibatalkan
        </button>
      </div>{' '}
      <div className="stack gap-3" id="o-p0" role="tabpanel">
        <article className="card stack gap-4" style={{ padding: '16px 18px' }}>
          <div className="row between wrap gap-2">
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
                <div className="semibold">PO-2B-0254</div>
                <div className="xs subtle">PO Lebaran · Batch 2 · 22 pcs</div>
              </div>
            </div>
            <div className="row gap-3">
              <span className="badge badge--success">DP lunas</span>
              <span className="price">Rp 3.890.000</span>
            </div>
          </div>
          <div className="track" aria-label="Progres pesanan">
            <div className="track__step is-done">
              <i />
              <span>Dibayar</span>
            </div>
            <div className="track__step is-current">
              <i />
              <span>Produksi</span>
            </div>
            <div className="track__step">
              <i />
              <span>Dikirim</span>
            </div>
            <div className="track__step">
              <i />
              <span>Selesai</span>
            </div>
          </div>
        </article>
        <article className="card stack gap-4" style={{ padding: '16px 18px' }}>
          <div className="row between wrap gap-2">
            <div className="row gap-3">
              <img
                className="thumb"
                src="/assets/img/produk/khimar-nadia.webp"
                alt=""
                loading="lazy"
                width="400"
                height="400"
              />
              <div>
                <div className="semibold">PO-2B-0231</div>
                <div className="xs subtle">PO Lebaran · Batch 2 · 6 pcs</div>
              </div>
            </div>
            <div className="row gap-3">
              <span className="badge badge--warning">Menunggu DP</span>
              <span className="price">Rp 1.290.000</span>
            </div>
          </div>
          <div className="track" aria-label="Progres pesanan">
            <div className="track__step is-current">
              <i />
              <span>Dibayar</span>
            </div>
            <div className="track__step">
              <i />
              <span>Produksi</span>
            </div>
            <div className="track__step">
              <i />
              <span>Dikirim</span>
            </div>
            <div className="track__step">
              <i />
              <span>Selesai</span>
            </div>
          </div>
          <div className="row between wrap gap-2 alert alert--warning" style={{ margin: '0' }}>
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
            <span className="grow">Bayar DP sebelum 8 Mar, 22.10 atau pesanan dibatalkan otomatis.</span>
            <Link className="btn btn--primary btn--sm" href="/toko/bayar">
              <span>Bayar DP</span>
            </Link>
          </div>
        </article>
        <article className="card stack gap-4" style={{ padding: '16px 18px' }}>
          <div className="row between wrap gap-2">
            <div className="row gap-3">
              <img
                className="thumb"
                src="/assets/img/produk/set-zahwa.webp"
                alt=""
                loading="lazy"
                width="400"
                height="400"
              />
              <div>
                <div className="semibold">PO-1B-0178</div>
                <div className="xs subtle">PO Lebaran · Batch 1 · 18 pcs</div>
              </div>
            </div>
            <div className="row gap-3">
              <span className="badge badge--info">Dikirim</span>
              <span className="price">Rp 3.870.000</span>
            </div>
          </div>
          <div className="track" aria-label="Progres pesanan">
            <div className="track__step is-done">
              <i />
              <span>Dibayar</span>
            </div>
            <div className="track__step is-done">
              <i />
              <span>Produksi</span>
            </div>
            <div className="track__step is-current">
              <i />
              <span>Dikirim</span>
            </div>
            <div className="track__step">
              <i />
              <span>Selesai</span>
            </div>
          </div>
          <div className="row gap-2 small muted">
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
            JNE · resi <b className="mono">JP7781002299</b>{' '}
            <button className="semibold" data-copy="JP7781002299">
              Salin
            </button>
          </div>
        </article>
        <article className="card stack gap-4" style={{ padding: '16px 18px' }}>
          <div className="row between wrap gap-2">
            <div className="row gap-3">
              <img
                className="thumb"
                src="/assets/img/produk/khimar-aisyah.webp"
                alt=""
                loading="lazy"
                width="400"
                height="400"
              />
              <div>
                <div className="semibold">PO-KJ-0090</div>
                <div className="xs subtle">Khimar Januari · 12 pcs</div>
              </div>
            </div>
            <div className="row gap-3">
              <span className="badge badge--success">Selesai</span>
              <span className="price">Rp 1.260.000</span>
            </div>
          </div>
          <div className="track" aria-label="Progres pesanan">
            <div className="track__step is-done">
              <i />
              <span>Dibayar</span>
            </div>
            <div className="track__step is-done">
              <i />
              <span>Produksi</span>
            </div>
            <div className="track__step is-done">
              <i />
              <span>Dikirim</span>
            </div>
            <div className="track__step is-done">
              <i />
              <span>Selesai</span>
            </div>
          </div>
        </article>
      </div>{' '}
      <div id="o-p1" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
              <path d="m7.5 4.27 9 5.15" />
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
          </span>
          <p>Pesanan yang sudah diterima muncul di sini.</p>
        </div>
      </div>
      <div id="o-p2" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--success icon-box--lg icon-box--round">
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
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <p>Tidak ada pesanan yang dibatalkan.</p>
        </div>
      </div>
    </StoreShell>
  );
}
