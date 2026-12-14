import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Masuk' };

export default function Page() {
  return (
    <>
      <main className="auth">
        <div className="auth__form">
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
          <div className="auth__inner">
            <div className="stack gap-2">
              <h1 className="h1">Selamat datang kembali</h1>
              <p className="muted">Masuk ke dashboard usahamu.</p>
            </div>{' '}
            <form className="stack gap-4" data-demo="/app" noValidate>
              {' '}
              <div className="field">
                <label className="label" htmlFor="f-0p964n">
                  Email
                </label>
                <input
                  className="input"
                  id="f-0p964n"
                  name="f-0p964n"
                  type="email"
                  placeholder="nama@usaha.id"
                  required
                  autoComplete="email"
                />
              </div>{' '}
              <div className="field">
                <label className="label" htmlFor="f-3u8yfr">
                  Kata sandi
                </label>
                <div className="input-group">
                  <input
                    className="input"
                    id="f-3u8yfr"
                    name="f-3u8yfr"
                    type="password"
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                  />
                  <button
                    className="input-group__addon input-group__addon--plain"
                    type="button"
                    data-password-toggle=""
                    aria-label="Tampilkan sandi"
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
                      <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
              </div>{' '}
              <div className="row between">
                <label className="check">
                  <input type="checkbox" defaultChecked />
                  <span>Ingat saya 7 hari</span>
                </label>
                <Link className="small semibold" href="/lupa-sandi">
                  Lupa sandi?
                </Link>
              </div>{' '}
              <button className="btn btn--primary btn--lg btn--block" type="submit">
                <span>Masuk</span>
              </button>{' '}
              <div className="row gap-3 xs subtle">
                <hr className="divider grow" />
                atau
                <hr className="divider grow" />
              </div>{' '}
              <Link className="btn btn--secondary btn--lg btn--block" href="/verifikasi">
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
                <span>Masuk dengan kode WhatsApp</span>
              </Link>{' '}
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span>
                Reseller masuk lewat link toko usaha, misalnya <b>nurralabel.prapesan.id</b>, bukan di halaman ini.
              </span>
            </div>{' '}
            <p className="small muted t-center">
              Belum punya akun?{' '}
              <Link className="semibold" style={{ color: 'var(--text)' }} href="/daftar">
                Coba gratis 14 hari
              </Link>
            </p>
          </div>
          <p className="xs subtle">© 2027 Prapesan · Dibangun oleh selesaiin.web.id</p>
        </div>
        <aside className="auth__aside card--dark" aria-hidden="true">
          <img src="/assets/img/produk/hampers-nastar.svg" alt="" loading="lazy" width="400" height="400" />
          <blockquote className="h3" style={{ maxWidth: '440px', color: '#fff' }}>
            “Order hampers dari 40 reseller sekarang masuk satu tempat, DP-nya langsung tercatat.”
          </blockquote>
          <span className="small" style={{ color: '#B8BFCC' }}>
            Bu Ratna · Dapur Bu Ratna (ilustrasi)
          </span>
          <div className="row gap-8 mt-4">
            <div>
              <div className="h3" style={{ color: 'var(--accent)' }}>
                15 mnt
              </div>
              <div className="xs" style={{ color: '#B8BFCC' }}>
                setup awal
              </div>
            </div>
            <div>
              <div className="h3" style={{ color: 'var(--accent)' }}>
                0
              </div>
              <div className="xs" style={{ color: '#B8BFCC' }}>
                spreadsheet
              </div>
            </div>
            <div>
              <div className="h3" style={{ color: 'var(--accent)' }}>
                14 hari
              </div>
              <div className="xs" style={{ color: '#B8BFCC' }}>
                uji coba gratis
              </div>
            </div>
          </div>
        </aside>
      </main>
    </>
  );
}
