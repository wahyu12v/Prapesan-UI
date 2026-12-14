import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pembayaran berhasil' };

export default function Page() {
  return (
    <StoreShell active="Pesanan" narrow>
      <div
        className="stack gap-5"
        style={{ alignItems: 'center', textAlign: 'center', padding: '32px 0' }}
        data-confetti=""
      >
        <div className="success-burst">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h1 className="h1">DP diterima, pesanan aman!</h1>
        <p className="muted" style={{ maxWidth: '440px' }}>
          Pesananmu sudah masuk rekap produksi. Pengingat pelunasan dikirim lewat WhatsApp H-3 sebelum ready.
        </p>
      </div>{' '}
      <section className="card">
        <div className="card__body stack gap-3">
          <div className="kv">
            <span>No. pesanan</span>
            <span>
              <b>PO-2B-0254</b>
            </span>
          </div>
          <div className="kv">
            <span>DP dibayar</span>
            <span>Rp 1.915.000</span>
          </div>
          <div className="kv">
            <span>Sisa pelunasan</span>
            <span>Rp 1.915.000 + ongkir</span>
          </div>
          <div className="kv">
            <span>Jatuh tempo pelunasan</span>
            <span>2 April 2027</span>
          </div>
        </div>
      </section>{' '}
      <div className="row wrap center gap-3">
        <Link className="btn btn--primary" href="/toko/pesanan">
          <span>Lihat pesanan</span>
        </Link>
        <Link className="btn btn--secondary" href="/toko">
          <span>Belanja lagi</span>
        </Link>
      </div>
    </StoreShell>
  );
}
