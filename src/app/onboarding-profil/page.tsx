import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Onboarding · Profil usaha' };

export default function Page() {
  return (
    <>
      <div className="onboard">
        <header className="onboard__top">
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
          <div className="row gap-3 hide-mobile">
            <span className="small muted">Langkah 1 dari 4</span>
            <div style={{ width: '160px' }}>
              <div
                className="progress"
                role="progressbar"
                aria-valuenow={25}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres setup"
              >
                <div className="progress__bar" style={{ width: '25%' }} />
              </div>
            </div>
          </div>
          <Link className="small semibold" href="/app">
            Lewati dulu
          </Link>
        </header>{' '}
        <main className="onboard__body">
          <nav className="steps" aria-label="Langkah setup">
            <Link className="step is-current" href="/onboarding-profil" aria-current="step">
              <span className="step__num">1</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Profil usaha</span>
                <span className="xs subtle">Nama, jenis usaha, kontak</span>
              </span>
            </Link>
            <Link className="step" href="/onboarding-harga">
              <span className="step__num">2</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Level harga</span>
                <span className="xs subtle">Agen, reseller, member</span>
              </span>
            </Link>
            <Link className="step" href="/onboarding-produk">
              <span className="step__num">3</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Produk pertama</span>
                <span className="xs subtle">Import Excel atau manual</span>
              </span>
            </Link>
            <Link className="step" href="/onboarding-mitra">
              <span className="step__num">4</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Undang mitra</span>
                <span className="xs subtle">Bagikan link toko</span>
              </span>
            </Link>
          </nav>{' '}
          <section className="card card--pad stack gap-6" style={{ padding: '32px' }}>
            <div className="stack gap-2">
              <h1 className="h1">Ceritakan usahamu</h1>
              <p className="muted">Kami siapkan template katalog dan varian sesuai jenis usahamu.</p>
            </div>{' '}
            <fieldset className="field" style={{ border: '0' }}>
              <legend className="label" style={{ marginBottom: '8px' }}>
                Jenis usaha
              </legend>
              <div className="grid grid-4 keep-2" style={{ gap: '12px' }}>
                <label
                  className="option-card"
                  style={{ padding: '0', overflow: 'hidden', gap: '0', position: 'relative' }}
                >
                  <input type="radio" name="jenis" defaultChecked />
                  <img src="/assets/img/produk/gamis-alesha.svg" alt="" loading="lazy" width="400" height="400" />
                  <span className="small semibold" style={{ padding: '10px 12px' }}>
                    Fashion &amp; hijab
                  </span>
                </label>
                <label
                  className="option-card"
                  style={{ padding: '0', overflow: 'hidden', gap: '0', position: 'relative' }}
                >
                  <input type="radio" name="jenis" />
                  <img src="/assets/img/produk/hampers-nastar.svg" alt="" loading="lazy" width="400" height="400" />
                  <span className="small semibold" style={{ padding: '10px 12px' }}>
                    Kuliner &amp; hampers
                  </span>
                </label>
                <label
                  className="option-card"
                  style={{ padding: '0', overflow: 'hidden', gap: '0', position: 'relative' }}
                >
                  <input type="radio" name="jenis" />
                  <img src="/assets/img/produk/serum-glow.svg" alt="" loading="lazy" width="400" height="400" />
                  <span className="small semibold" style={{ padding: '10px 12px' }}>
                    Skincare &amp; kosmetik
                  </span>
                </label>
                <label
                  className="option-card"
                  style={{ padding: '0', overflow: 'hidden', gap: '0', position: 'relative' }}
                >
                  <input type="radio" name="jenis" />
                  <img src="/assets/img/produk/tas-anyaman.svg" alt="" loading="lazy" width="400" height="400" />
                  <span className="small semibold" style={{ padding: '10px 12px' }}>
                    Kerajinan &amp; lainnya
                  </span>
                </label>
              </div>
              <span className="hint">Varian otomatis: ukuran &amp; warna. Bisa diubah kapan saja.</span>
            </fieldset>{' '}
            <div className="grid grid-2" style={{ gap: '16px' }}>
              <div className="field">
                <label className="label" htmlFor="f-k2d7fh">
                  Nama usaha
                </label>
                <input className="input" id="f-k2d7fh" name="f-k2d7fh" type="text" defaultValue="Nurra Label" />
              </div>
              <div className="field">
                <label className="label" htmlFor="f-ezl2ou">
                  Kota
                </label>
                <select className="select" id="f-ezl2ou" name="f-ezl2ou">
                  <option>Pekanbaru, Riau</option>
                  <option>Bandung, Jawa Barat</option>
                  <option>Medan, Sumatera Utara</option>
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-mzudql">
                  WhatsApp usaha
                </label>
                <div className="input-group">
                  <span className="input-group__addon">+62</span>
                  <input className="input" id="f-mzudql" name="f-mzudql" type="tel" defaultValue="812 3456 7890" />
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-c6cl9t">
                  Instagram <span className="opt">(opsional)</span>
                </label>
                <div className="input-group">
                  <span className="input-group__addon">@</span>
                  <input className="input" id="f-c6cl9t" name="f-c6cl9t" type="text" defaultValue="nurralabel" />
                </div>
              </div>
            </div>{' '}
            <label className="dropzone" style={{ cursor: 'pointer' }}>
              <svg
                className="ic ic-lg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m17 8-5-5-5 5M12 3v12" />
              </svg>
              <span className="small semibold" style={{ color: 'var(--text)' }}>
                Unggah logo usaha
              </span>
              <span className="xs">PNG atau JPG, maks. 2 MB</span>
              <input className="sr-only" type="file" accept="image/*" />
            </label>{' '}
            <div className="row between">
              <Link className="btn btn--ghost" href="/app">
                <span>Nanti saja</span>
              </Link>
              <Link className="btn btn--primary" href="/onboarding-harga">
                <span>Simpan &amp; lanjut</span>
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
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
