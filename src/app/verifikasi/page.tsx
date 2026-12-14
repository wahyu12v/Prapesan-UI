import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Verifikasi WhatsApp' };

export default function Page() {
  return (
    <>
      <main className="auth-center">
        <Link className="logo" href="/" aria-label="Prapesan, ke beranda">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#14213D" />
            <path
              d="M11 25V9h6.2a5 5 0 0 1 0 10H11"
              fill="none"
              stroke="#F7F3EA"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="22.5" cy="23.5" r="3.4" fill="#F2B705" />
          </svg>
          <span>prapesan</span>
        </Link>
        <div className="card card--raised auth-card stack gap-5">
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
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </span>
          <div className="stack gap-2">
            <h1 className="h2">Masukkan kode dari WhatsApp</h1>
            <p className="small muted">
              Kode 6 digit dikirim ke <b>+62 812 •••• 7890</b>
            </p>
          </div>{' '}
          <form className="stack gap-4" data-demo="/onboarding-profil">
            <div className="otp" data-otp="">
              <input inputMode="numeric" maxLength={1} aria-label="Digit 1" autoFocus required />
              <input inputMode="numeric" maxLength={1} aria-label="Digit 2" required />
              <input inputMode="numeric" maxLength={1} aria-label="Digit 3" required />
              <input inputMode="numeric" maxLength={1} aria-label="Digit 4" required />
              <input inputMode="numeric" maxLength={1} aria-label="Digit 5" required />
              <input inputMode="numeric" maxLength={1} aria-label="Digit 6" required />
            </div>{' '}
            <p className="small muted">
              Belum menerima?{' '}
              <button
                className="semibold"
                type="button"
                style={{ color: 'var(--text)' }}
                data-toast={'{"title":"Kode dikirim ulang","tone":"light"}'}
              >
                Kirim ulang
              </button>
            </p>
            <button className="btn btn--primary btn--block" type="submit">
              <span>Verifikasi</span>
            </button>
          </form>{' '}
          <div className="alert">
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
            <span>Jangan bagikan kode ini ke siapa pun, termasuk yang mengaku tim Prapesan.</span>
          </div>
        </div>
        <Link className="small muted row gap-2" href="/masuk">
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
            <path d="m15 18-6-6 6-6" />
          </svg>
          Kembali ke halaman masuk
        </Link>
      </main>
    </>
  );
}
