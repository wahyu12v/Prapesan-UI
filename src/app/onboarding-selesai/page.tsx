import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Toko siap' };

export default function Page() {
  return (
    <>
      <main className="auth-center" data-confetti="">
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
        </div>{' '}
        <h1 className="display t-center" style={{ maxWidth: '760px' }}>
          Tokomu siap terima pesanan!
        </h1>
        <p className="lead t-center" style={{ maxWidth: '560px' }}>
          24 produk dan 4 level harga sudah tersimpan. Langkah berikutnya: buka sesi PO pertamamu.
        </p>{' '}
        <div className="row wrap center gap-3">
          <span className="pill">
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
              <path d="m7.5 4.27 9 5.15" />
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
            24 produk
          </span>
          <span className="pill">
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
            4 level harga
          </span>
          <span className="pill">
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
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            12 undangan terkirim
          </span>
        </div>{' '}
        <div className="row wrap center gap-3">
          <Link className="btn btn--primary btn--lg" href="/app/sesi-po-baru">
            <span>Buka sesi PO pertama</span>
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
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link className="btn btn--secondary btn--lg" href="/app">
            <span>Ke dashboard</span>
          </Link>
        </div>
      </main>
    </>
  );
}
