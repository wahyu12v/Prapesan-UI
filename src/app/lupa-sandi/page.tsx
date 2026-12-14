import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Lupa kata sandi' };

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
              <rect width="18" height="11" x="3" y="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <div className="stack gap-2">
            <h1 className="h2">Lupa kata sandi?</h1>
            <p className="small muted">
              Masukkan email atau nomor WhatsApp yang terdaftar. Kami kirim link untuk membuat sandi baru.
            </p>
          </div>{' '}
          <form className="stack gap-4" noValidate data-reveal-next="">
            <div className="field">
              <label className="label" htmlFor="f-7eyan9">
                Email atau No. WhatsApp
              </label>
              <input className="input" id="f-7eyan9" name="f-7eyan9" type="text" placeholder="nama@usaha.id" required />
            </div>
            <button className="btn btn--primary btn--block" type="submit">
              <span>Kirim link reset</span>
            </button>
          </form>{' '}
          <div className="alert alert--success" hidden role="status">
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
            <span>Link reset terkirim ke WhatsApp 0812 •••• 7890. Berlaku 30 menit.</span>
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
