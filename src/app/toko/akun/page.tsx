import Link from 'next/link';
import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Akun saya' };

export default function Page() {
  return (
    <StoreShell active="Akun" heading={<>Akun</>} narrow>
      {' '}
      <div className="card row gap-4" style={{ padding: '20px' }}>
        <span className="avatar avatar--lg" aria-hidden="true">
          NC
        </span>
        <div className="grow">
          <div className="h3">Nisa Collection</div>
          <div className="small muted">0857 •••• 9988 · Bandung</div>
        </div>
        <span className="badge badge--primary badge--plain">Reseller</span>
      </div>{' '}
      <div
        className="card card--flat stack gap-2"
        style={{ padding: '16px 18px', background: 'var(--c-yellow-soft)', borderColor: '#F5D565' }}
      >
        <div className="row between">
          <span className="small semibold">Naik ke level Agen</span>
          <span className="xs muted">18 / 30 pcs di PO ini</span>
        </div>
        <div
          className="progress progress--gold"
          role="progressbar"
          aria-valuenow={60}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress__bar" style={{ width: '60%' }} />
        </div>
        <span className="xs muted">Pesan 12 pcs lagi di PO Lebaran Batch 2 untuk hemat Rp 16.000/pcs.</span>
      </div>{' '}
      <section className="card">
        <nav className="stack" aria-label="Menu akun">
          <a data-act="profile-edit" className="row gap-3" href="#" style={{ padding: '14px 18px' }}>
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
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="grow semibold small">Profil &amp; alamat</span>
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
          </a>
          <a data-act="address-edit" className="row gap-3" href="#" style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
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
              <path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="grow semibold small">Alamat pengiriman</span>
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
          </a>
          <Link
            className="row gap-3"
            href="/toko/notifikasi"
            style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}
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
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="grow semibold small">Notifikasi WhatsApp</span>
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
          </Link>
          <a data-act="install-app" className="row gap-3" href="#" style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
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
            <span className="grow semibold small">Pasang aplikasi di HP</span>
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
          </a>
          <a data-act="wa" data-text="Halo Kak, saya Nisa Collection, mau tanya soal PO." className="row gap-3" href="#" style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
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
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            <span className="grow semibold small">Hubungi Nurra Label</span>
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
          </a>
          <a
            className="row gap-3"
            href="/masuk"
            style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', color: 'var(--danger)' }}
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
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            <span className="grow semibold small">Keluar</span>
          </a>
        </nav>
      </section>{' '}
      <section className="card">
        <div className="card__head">
          <h2 className="h4">Notifikasi WhatsApp</h2>
        </div>
        <div className="card__body stack gap-4">
          <label className="switch">
            <input type="checkbox" role="switch" defaultChecked />
            <span>Konfirmasi pesanan &amp; pembayaran</span>
          </label>
          <label className="switch">
            <input type="checkbox" role="switch" defaultChecked />
            <span>Pengingat tagihan</span>
          </label>
          <label className="switch">
            <input type="checkbox" role="switch" defaultChecked />
            <span>PO baru dibuka</span>
          </label>
          <label className="switch">
            <input type="checkbox" role="switch" />
            <span>Promo &amp; info produk</span>
          </label>
        </div>
      </section>{' '}
      <p className="xs subtle t-center">Ditenagai Prapesan · Dibangun oleh selesaiin.web.id</p>
    </StoreShell>
  );
}
