import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Tagihan saya' };

export default function Page() {
  return (
    <StoreShell active="Tagihan" heading={<>Tagihan</>}>
      <h1 className="h1">Tagihan</h1>{' '}
      <div className="card card--dark on-dark row wrap between gap-4" style={{ padding: '22px 24px' }}>
        <div>
          <div className="xs" style={{ color: '#B8BFCC' }}>
            Total belum dibayar
          </div>
          <div className="h1 num" style={{ color: 'var(--accent)' }}>
            Rp 2.615.000
          </div>
          <div className="xs" style={{ color: '#B8BFCC' }}>
            2 tagihan · terdekat jatuh tempo hari ini
          </div>
        </div>
        <Link className="btn btn--accent" href="/toko/bayar">
          <span>Bayar semua</span>
        </Link>
      </div>{' '}
      <div className="stack gap-3">
        <article className="card row wrap between gap-3" style={{ padding: '16px 18px' }}>
          <div className="row gap-3">
            <span className="icon-box icon-box--danger icon-box--sm">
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
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11" />
              </svg>
            </span>
            <div>
              <div className="semibold">INV-0398</div>
              <div className="xs subtle">DP 50% · PO-2B-0231 · Hari ini, 22.10</div>
            </div>
          </div>
          <div className="row gap-3">
            <span className="badge badge--danger">Jatuh tempo</span>
            <span className="price">Rp 645.000</span>
            <Link className="btn btn--primary btn--sm" href="/toko/bayar">
              <span>Bayar</span>
            </Link>
          </div>
        </article>
        <article className="card row wrap between gap-3" style={{ padding: '16px 18px' }}>
          <div className="row gap-3">
            <span className="icon-box icon-box--warning icon-box--sm">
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
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11" />
              </svg>
            </span>
            <div>
              <div className="semibold">INV-0371</div>
              <div className="xs subtle">Pelunasan · PO-1B-0178 · 2 Apr 2027</div>
            </div>
          </div>
          <div className="row gap-3">
            <span className="badge badge--warning">Belum dibayar</span>
            <span className="price">Rp 1.970.000</span>
            <Link className="btn btn--primary btn--sm" href="/toko/bayar">
              <span>Bayar</span>
            </Link>
          </div>
        </article>
        <article className="card row wrap between gap-3" style={{ padding: '16px 18px' }}>
          <div className="row gap-3">
            <span className="icon-box icon-box--success icon-box--sm">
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <div>
              <div className="semibold">INV-0412</div>
              <div className="xs subtle">DP 50% · PO-2B-0254 · Dibayar 8 Mar</div>
            </div>
          </div>
          <div className="row gap-3">
            <span className="badge badge--success">Lunas</span>
            <span className="price">Rp 1.970.000</span>
            <button data-act="print-receipt" className="btn btn--ghost btn--sm" type="button">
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
              <span>Kuitansi</span>
            </button>
          </div>
        </article>
      </div>
    </StoreShell>
  );
}
