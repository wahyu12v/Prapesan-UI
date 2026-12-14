import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Checkout' };

export default function Page() {
  return (
    <StoreShell
      active="Keranjang"
      back="/toko/keranjang"
      heading={<>Checkout</>}
      sub={<>22 pcs · PO Lebaran Batch 2</>}
    >
      {' '}
      <div className="layout-aside">
        <div className="stack gap-6">
          <section className="card">
            <div className="card__head">
              <h2 className="h4">Alamat pengiriman</h2>
              <button data-act="address-edit" type="button" className="card-link">Ubah</button>
            </div>
            <div className="card__body stack gap-1 small">
              <span className="semibold">Nisa Collection · 0857 •••• 9988</span>
              <span className="muted">Jl. Sukajadi No. 14, Bandung, Jawa Barat 40162</span>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <h2 className="h4">Pengiriman</h2>
            </div>
            <div className="card__body stack gap-3">
              <label
                className="option-card row between"
                style={{ flexDirection: 'row', alignItems: 'center', position: 'relative' }}
              >
                <input type="radio" name="kirim" defaultChecked />
                <span className="stack">
                  <span className="semibold">JNE Reguler</span>
                  <span className="xs muted">Estimasi 2–3 hari setelah ready</span>
                </span>
                <span className="semibold">Rp 48.000</span>
              </label>
              <label
                className="option-card row between"
                style={{ flexDirection: 'row', alignItems: 'center', position: 'relative' }}
              >
                <input type="radio" name="kirim" />
                <span className="stack">
                  <span className="semibold">J&amp;T Express</span>
                  <span className="xs muted">Estimasi 2–4 hari setelah ready</span>
                </span>
                <span className="semibold">Rp 44.000</span>
              </label>
              <label
                className="option-card row between"
                style={{ flexDirection: 'row', alignItems: 'center', position: 'relative' }}
              >
                <input type="radio" name="kirim" />
                <span className="stack">
                  <span className="semibold">Ambil di toko</span>
                  <span className="xs muted">Pekanbaru</span>
                </span>
                <span className="semibold">Gratis</span>
              </label>
              <p className="xs subtle">Ongkir ditagih bersama pelunasan.</p>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <h2 className="h4">Metode bayar DP</h2>
            </div>
            <div className="card__body grid grid-2" style={{ gap: '10px' }}>
              <label className="option-card" style={{ position: 'relative' }}>
                <input type="radio" name="bayar" defaultChecked />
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
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                </span>
                <span className="semibold">Virtual Account</span>
                <span className="xs muted">BCA, BNI, BRI, Mandiri</span>
              </label>
              <label className="option-card" style={{ position: 'relative' }}>
                <input type="radio" name="bayar" />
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
                    <rect width="5" height="5" x="3" y="3" rx="1" />
                    <rect width="5" height="5" x="16" y="3" rx="1" />
                    <rect width="5" height="5" x="3" y="16" rx="1" />
                    <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
                  </svg>
                </span>
                <span className="semibold">QRIS</span>
                <span className="xs muted">Semua e-wallet &amp; m-banking</span>
              </label>
            </div>
          </section>{' '}
          <div className="field">
            <label className="label" htmlFor="f-z9lugw">
              Catatan untuk penjual <span className="opt">(opsional)</span>
            </label>
            <textarea
              className="textarea"
              id="f-z9lugw"
              name="f-z9lugw"
              placeholder="Contoh: tolong pisahkan per ukuran"
            />
          </div>
        </div>{' '}
        <div className="stack gap-4">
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
              <div className="kv">
                <span>Ongkir (ditagih saat pelunasan)</span>
                <span>Rp 48.000</span>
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
              <Link className="btn btn--primary btn--lg btn--block" href="/toko/bayar">
                <span>Bayar DP sekarang</span>
              </Link>
            </div>
          </section>
          <p className="xs subtle row start gap-2">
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
            Dengan membayar, kamu setuju pesanan PO tidak bisa dibatalkan setelah PO ditutup.
          </p>
        </div>
      </div>
    </StoreShell>
  );
}
