import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Notifikasi' };

export default function Page() {
  return (
    <StoreShell active="Akun" back="/toko/akun" heading={<>Notifikasi</>} narrow>
      <section className="card">
        <div className="stack">
          <a className="row start gap-3" href="/toko/tagihan" style={{ padding: '16px 18px', background: 'var(--c-yellow-soft)' }}>
            <span className="icon-box icon-box--success icon-box--sm icon-box--round">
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
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </span>
            <div className="grow">
              <div className="row between gap-2">
                <span className="small semibold">DP diterima</span>
                <span className="xs subtle">2 mnt</span>
              </div>
              <p className="xs muted">Pembayaran Rp 1.970.000 untuk PO-2B-0254 berhasil.</p>
            </div>
          </a>
          <a
            className="row start gap-3"
            href="/toko/bayar"
            style={{ padding: '16px 18px', borderTop: '1px solid var(--border)', background: 'var(--c-yellow-soft)' }}
          >
            <span className="icon-box icon-box--warning icon-box--sm icon-box--round">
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
            </span>
            <div className="grow">
              <div className="row between gap-2">
                <span className="small semibold">Tagihan jatuh tempo hari ini</span>
                <span className="xs subtle">1 jam</span>
              </div>
              <p className="xs muted">INV-0398 · bayar sebelum 22.10 agar pesanan tidak batal.</p>
            </div>
          </a>
          <a
            className="row start gap-3"
            href="/toko"
            style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}
          >
            <span className="icon-box icon-box--accent icon-box--sm icon-box--round">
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
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </span>
            <div className="grow">
              <div className="row between gap-2">
                <span className="small semibold">PO Hampers Lebaran dibuka 15 Mar</span>
                <span className="xs subtle">Kemarin</span>
              </div>
              <p className="xs muted">Pasang pengingat agar tidak kehabisan kuota.</p>
            </div>
          </a>
          <a
            className="row start gap-3"
            href="/toko/pesanan"
            style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}
          >
            <span className="icon-box icon-box--sm icon-box--round">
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
            </span>
            <div className="grow">
              <div className="row between gap-2">
                <span className="small semibold">Pesanan dikirim</span>
                <span className="xs subtle">3 Mar</span>
              </div>
              <p className="xs muted">PO-1B-0178 dikirim lewat JNE, resi JP7781002299.</p>
            </div>
          </a>
        </div>
      </section>
    </StoreShell>
  );
}
