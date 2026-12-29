import Link from 'next/link';
import Logo from '@/components/Logo';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Daftar' };

export default function Page() {
  return (
    <>
      <main className="auth">
        <div className="auth__form">
          <Logo />
          <div className="auth__inner">
            <div className="stack gap-2">
              <h1 className="h1">Daftarkan usahamu</h1>
              <p className="muted">Gratis 14 hari, tanpa kartu kredit. Cocok untuk semua jenis UMKM.</p>
            </div>{' '}
            <form className="stack gap-4" data-demo="/verifikasi" noValidate>
              {' '}
              <div className="grid grid-2" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-zfbv3j">
                    Nama lengkap
                  </label>
                  <input
                    className="input"
                    id="f-zfbv3j"
                    name="f-zfbv3j"
                    type="text"
                    placeholder="Rina Aulia"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-qlovqa">
                    No. WhatsApp
                  </label>
                  <div className="input-group">
                    <span className="input-group__addon">+62</span>
                    <input
                      className="input"
                      id="f-qlovqa"
                      name="f-qlovqa"
                      type="tel"
                      placeholder="812 3456 7890"
                      required
                      autoComplete="tel-national"
                    />
                  </div>
                </div>
              </div>{' '}
              <div className="field">
                <label className="label" htmlFor="f-gxtrum">
                  Email
                </label>
                <input
                  className="input"
                  id="f-gxtrum"
                  name="f-gxtrum"
                  type="email"
                  placeholder="nama@usaha.id"
                  required
                  autoComplete="email"
                />
              </div>{' '}
              <div className="field">
                <label className="label" htmlFor="f-ancr9r">
                  Nama usaha
                </label>
                <input className="input" id="f-ancr9r" name="f-ancr9r" type="text" placeholder="Nurra Label" required />
              </div>{' '}
              <div className="field is-valid">
                <label className="label" htmlFor="f-su5cw2">
                  Alamat toko
                </label>
                <div className="input-group">
                  <input className="input" id="f-su5cw2" name="f-su5cw2" type="text" defaultValue="nurralabel" />
                  <span className="input-group__addon">.prapesan.id</span>
                </div>
                <span className="hint">✓ Tersedia. Link ini dibagikan ke reseller.</span>
              </div>{' '}
              <div className="field">
                <label className="label" htmlFor="f-uhi5br">
                  Kata sandi
                </label>
                <div className="input-group">
                  <input
                    className="input"
                    id="f-uhi5br"
                    name="f-uhi5br"
                    type="password"
                    placeholder="Minimal 8 karakter"
                    required
                    minLength={8}
                    autoComplete="new-password"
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
                <span className="hint">Minimal 8 karakter, campur huruf dan angka.</span>
              </div>{' '}
              <label className="check">
                <input type="checkbox" defaultChecked />
                <span>
                  Saya setuju dengan{' '}
                  <a target="_blank" className="semibold" href="/syarat" style={{ textDecoration: 'underline' }}>
                    Syarat Layanan
                  </a>{' '}
                  dan{' '}
                  <a target="_blank" className="semibold" href="/privasi" style={{ textDecoration: 'underline' }}>
                    Kebijakan Privasi
                  </a>
                </span>
              </label>{' '}
              <button className="btn btn--primary btn--lg btn--block" type="submit">
                <span>Buat akun &amp; mulai uji coba</span>
              </button>{' '}
            </form>
            <p className="small muted t-center">
              Sudah punya akun?{' '}
              <Link className="semibold" style={{ color: 'var(--text)' }} href="/masuk">
                Masuk
              </Link>
            </p>
          </div>
          <p className="xs subtle">© 2027 Prapesan · Dibangun oleh selesaiin.web.id</p>
        </div>
        <aside className="auth__aside" aria-hidden="true">
          <img src="/assets/img/3d/auth.webp" alt="" width="900" height="1140" />
          <blockquote className="h3" style={{ maxWidth: '440px' }}>
            “Rekap PO Lebaran yang dulu tiga hari, sekarang selesai saat PO tutup.”
          </blockquote>
          <span className="small muted">
            Rina A. · Owner Nurra Label (ilustrasi)
          </span>
          <div className="row gap-8 mt-4">
            <div>
              <div className="h3" style={{ color: 'var(--primary)' }}>
                15 mnt
              </div>
              <div className="xs muted">
                setup awal
              </div>
            </div>
            <div>
              <div className="h3" style={{ color: 'var(--primary)' }}>
                0
              </div>
              <div className="xs muted">
                spreadsheet
              </div>
            </div>
            <div>
              <div className="h3" style={{ color: 'var(--primary)' }}>
                14 hari
              </div>
              <div className="xs muted">
                uji coba gratis
              </div>
            </div>
          </div>
        </aside>
      </main>
    </>
  );
}
