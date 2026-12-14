import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Styleguide' };

export default function Page() {
  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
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
          <nav className="site-nav" aria-label="Dokumentasi">
            <Link href="/styleguide">Styleguide</Link>
            <Link href="/sitemap">Semua halaman</Link>
            <Link href="/">Website</Link>
          </nav>
        </div>
      </header>
      <main className="container" style={{ paddingBottom: '80px' }}>
        {' '}
        <div className="section-head section-head--left" style={{ paddingTop: '48px', marginBottom: '8px' }}>
          <span className="eyebrow">Design system</span>
          <h1 className="display">Styleguide Prapesan</h1>
          <p className="lead">
            Semua token dan komponen yang dipakai di website, dashboard, dan portal reseller. Kelas CSS di sini adalah
            kontrak yang dipakai saat porting ke Next.js atau Laravel.
          </p>{' '}
          <div className="chips">
            <a className="chip" href="#warna">
              Warna
            </a>
            <a className="chip" href="#tipografi">
              Tipografi
            </a>
            <a className="chip" href="#tombol">
              Tombol
            </a>
            <a className="chip" href="#badge">
              Badge
            </a>
            <a className="chip" href="#form">
              Form
            </a>
            <a className="chip" href="#kartu">
              Kartu
            </a>
            <a className="chip" href="#data">
              Data
            </a>
            <a className="chip" href="#navigasi">
              Navigasi
            </a>
            <a className="chip" href="#overlay">
              Overlay
            </a>
            <a className="chip" href="#status">
              Status
            </a>
            <a className="chip" href="#ikon">
              Ikon
            </a>
          </div>
        </div>{' '}
        <section className="doc-section" id="warna">
          <div>
            <h2 className="h2">Warna</h2>
            <p className="small muted mt-1">
              Palet dari selesaiin.web.id, dipakai dengan gaya Prapesan sendiri. Variabel ada di{' '}
              <code className="code-tag">assets/css/tokens.css</code>.
            </p>
          </div>
          <div className="grid grid-4 keep-2" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))' }}>
            <div className="swatch-tile">
              <div style={{ background: '#14213D' }} />
              <div>
                <b>#14213D</b>
                <br />
                <code className="code-tag">--c-navy</code>
                <br />
                <span className="subtle">Primary · teks utama, tombol</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#1A294A' }} />
              <div>
                <b>#1A294A</b>
                <br />
                <code className="code-tag">--c-navy-2</code>
                <br />
                <span className="subtle">Hover primary</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#0F1A31' }} />
              <div>
                <b>#0F1A31</b>
                <br />
                <code className="code-tag">--c-navy-3</code>
                <br />
                <span className="subtle">Gradasi gelap</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#F7F3EA' }} />
              <div>
                <b>#F7F3EA</b>
                <br />
                <code className="code-tag">--c-cream</code>
                <br />
                <span className="subtle">Latar halaman</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#FDFBF6' }} />
              <div>
                <b>#FDFBF6</b>
                <br />
                <code className="code-tag">--c-offwhite</code>
                <br />
                <span className="subtle">Permukaan alternatif</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#FDE68A' }} />
              <div>
                <b>#FDE68A</b>
                <br />
                <code className="code-tag">--c-yellow</code>
                <br />
                <span className="subtle">Aksen · sorotan</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#FEF6D8' }} />
              <div>
                <b>#FEF6D8</b>
                <br />
                <code className="code-tag">--c-yellow-soft</code>
                <br />
                <span className="subtle">Latar sorotan</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#F2B705' }} />
              <div>
                <b>#F2B705</b>
                <br />
                <code className="code-tag">--c-gold</code>
                <br />
                <span className="subtle">Aksen kuat · progres</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#A16207' }} />
              <div>
                <b>#A16207</b>
                <br />
                <code className="code-tag">--c-amber</code>
                <br />
                <span className="subtle">Teks di atas kuning</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#1F7A4D' }} />
              <div>
                <b>#1F7A4D</b>
                <br />
                <code className="code-tag">--success</code>
                <br />
                <span className="subtle">Lunas, aktif</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#B45309' }} />
              <div>
                <b>#B45309</b>
                <br />
                <code className="code-tag">--warning</code>
                <br />
                <span className="subtle">Menunggu, jatuh tempo</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#B42318' }} />
              <div>
                <b>#B42318</b>
                <br />
                <code className="code-tag">--danger</code>
                <br />
                <span className="subtle">Batal, hapus</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#1D4ED8' }} />
              <div>
                <b>#1D4ED8</b>
                <br />
                <code className="code-tag">--info</code>
                <br />
                <span className="subtle">Perlu dicek</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#E7E0D2' }} />
              <div>
                <b>#E7E0D2</b>
                <br />
                <code className="code-tag">--border</code>
                <br />
                <span className="subtle">Garis</span>
              </div>
            </div>
            <div className="swatch-tile">
              <div style={{ background: '#5B6475' }} />
              <div>
                <b>#5B6475</b>
                <br />
                <code className="code-tag">--text-muted</code>
                <br />
                <span className="subtle">Teks sekunder</span>
              </div>
            </div>
          </div>
        </section>{' '}
        <section className="doc-section" id="tipografi">
          <div>
            <h2 className="h2">Tipografi</h2>
            <p className="small muted mt-1">Judul: Outfit. Teks: Plus Jakarta Sans. Angka memakai tabular-nums.</p>
          </div>
          <div className="stack gap-4">
            <span className="display">Display · Jualan PO jadi rapi</span>
            <h1 className="h1">H1 · Rekap produksi</h1>
            <h2 className="h2">H2 · PO Lebaran Batch 2</h2>
            <h3 className="h3">H3 · Ringkasan pesanan</h3>
            <h4 className="h4">H4 · Item pesanan</h4>
            <p className="lead">Lead · Ganti chat WhatsApp dan spreadsheet dengan satu sistem.</p>
            <p>
              Body · Harga otomatis untuk agen dan reseller. <span className="mark">Kata yang disorot</span> memakai{' '}
              <code className="code-tag">.mark</code>.
            </p>
            <p className="small muted">Small muted · keterangan sekunder</p>
            <span className="eyebrow">Eyebrow</span>
          </div>
        </section>{' '}
        <section className="doc-section" id="tombol">
          <div>
            <h2 className="h2">Tombol</h2>
            <p className="small muted mt-1">
              <code className="code-tag">.btn</code> + varian <code className="code-tag">--primary</code>{' '}
              <code className="code-tag">--secondary</code> <code className="code-tag">--accent</code>{' '}
              <code className="code-tag">--ghost</code> <code className="code-tag">--danger</code>, ukuran{' '}
              <code className="code-tag">--sm</code> <code className="code-tag">--lg</code>.
            </p>
          </div>
          <div className="row wrap gap-3">
            <button className="btn btn--primary" type="button">
              <span>Primary</span>
            </button>
            <button className="btn btn--secondary" type="button">
              <span>Secondary</span>
            </button>
            <button className="btn btn--accent" type="button">
              <span>Accent</span>
            </button>
            <button className="btn btn--ghost" type="button">
              <span>Ghost</span>
            </button>
            <button className="btn btn--danger" type="button">
              <span>Danger</span>
            </button>
            <button className="btn btn--primary" type="button">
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
                <path d="M5 12h14M12 5v14" />
              </svg>
              <span>Dengan ikon</span>
            </button>
            <button className="btn btn--secondary" type="button">
              <span>Ikon kanan</span>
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
            </button>
          </div>
          <div className="row wrap gap-3">
            <button className="btn btn--primary btn--sm" type="button">
              <span>Kecil</span>
            </button>
            <button className="btn btn--primary btn--lg" type="button">
              <span>Besar</span>
            </button>
            <button className="btn btn--primary" type="button" data-loading="Tersimpan">
              <span>Klik: loading → sukses</span>
            </button>
            <button className="btn btn--primary" type="button" disabled>
              <span>Nonaktif</span>
            </button>
            <button className="btn btn--secondary btn--icon" type="button" aria-label="Pengaturan">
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
                <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />
              </svg>
            </button>
          </div>
        </section>{' '}
        <section className="doc-section" id="badge">
          <div>
            <h2 className="h2">Badge &amp; chip</h2>
            <p className="small muted mt-1">
              Status pesanan dipetakan di <code className="code-tag">STATUS</code> pada{' '}
              <code className="code-tag">_src/lib.mjs</code>.
            </p>
          </div>
          <div className="row wrap gap-2">
            <span className="badge badge--success">DP lunas</span>
            <span className="badge badge--success">Lunas</span>
            <span className="badge badge--success">Selesai</span>
            <span className="badge badge--info">Dikirim</span>
            <span className="badge badge--warning">Menunggu DP</span>
            <span className="badge badge--warning">Belum dibayar</span>
            <span className="badge badge--info">Cek bukti</span>
            <span className="badge badge--danger">Jatuh tempo</span>
            <span className="badge badge--danger">Kedaluwarsa</span>
            <span className="badge badge--danger">Dibatalkan</span>
            <span className="badge badge--success">Dibuka</span>
            <span className="badge badge--info">Dijadwalkan</span>
            <span className="badge">Ditutup</span>
            <span className="badge">Draf</span>
            <span className="badge badge--success">Aktif</span>
            <span className="badge badge--warning">Menunggu</span>
            <span className="badge badge--info">Terjadwal</span>
            <span className="badge badge--primary">Produksi</span>
          </div>
          <div className="row wrap gap-2">
            <span className="badge">Default</span>
            <span className="badge badge--gold">Gold</span>
            <span className="badge badge--primary badge--plain">Primary</span>
            <span className="badge badge--success">Success</span>
            <span className="badge badge--warning">Warning</span>
            <span className="badge badge--danger">Danger</span>
          </div>
          <div className="chips" data-chip-group="single">
            <button className="chip is-active" type="button" aria-pressed="true">
              Semua
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Gamis
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Khimar
            </button>
            <button className="chip" type="button" aria-pressed="false">
              Hijab
            </button>
          </div>
        </section>{' '}
        <section className="doc-section" id="form">
          <div>
            <h2 className="h2">Form</h2>
            <p className="small muted mt-1">Label selalu terlihat, hint di bawah, status valid/error di dekat field.</p>
          </div>
          <div className="grid grid-3">
            <div className="field">
              <label className="label" htmlFor="f-btc176">
                Teks
              </label>
              <input className="input" id="f-btc176" name="f-btc176" type="text" placeholder="Nama usaha" />
            </div>
            <div className="field">
              <label className="label" htmlFor="f-p0bdq0">
                Dengan prefix
              </label>
              <div className="input-group">
                <span className="input-group__addon">+62</span>
                <input className="input" id="f-p0bdq0" name="f-p0bdq0" type="text" placeholder="812 3456 7890" />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-5kgudq">
                Dengan suffix
              </label>
              <div className="input-group">
                <input className="input" id="f-5kgudq" name="f-5kgudq" type="text" defaultValue="nurralabel" />
                <span className="input-group__addon">.prapesan.id</span>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-m15ikz">
                Kata sandi
              </label>
              <div className="input-group">
                <input className="input" id="f-m15ikz" name="f-m15ikz" type="password" defaultValue="rahasia123" />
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
            </div>
            <div className="field">
              <label className="label" htmlFor="f-5yuzzc">
                Pilihan
              </label>
              <select className="select" id="f-5yuzzc" name="f-5yuzzc">
                <option>Pekanbaru</option>
                <option>Bandung</option>
                <option>Medan</option>
              </select>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-lycipg">
                Opsional <span className="opt">(opsional)</span>
              </label>
              <input className="input" id="f-lycipg" name="f-lycipg" type="text" placeholder="@instagram" />
            </div>
            <div className="field is-valid">
              <label className="label" htmlFor="f-bmapm6">
                Valid
              </label>
              <input className="input" id="f-bmapm6" name="f-bmapm6" type="text" defaultValue="nurralabel" />
              <span className="hint">✓ Tersedia</span>
            </div>
            <div className="field is-error">
              <label className="label" htmlFor="f-cg7ivk">
                Error
              </label>
              <input className="input" id="f-cg7ivk" name="f-cg7ivk" type="text" defaultValue="nurra" />
              <span className="hint">Sudah dipakai toko lain</span>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-y4tq04">
                Catatan
              </label>
              <textarea className="textarea" id="f-y4tq04" name="f-y4tq04" placeholder="Tulis catatan…" />
            </div>
          </div>{' '}
          <div className="row wrap gap-6">
            <label className="check">
              <input type="checkbox" defaultChecked />
              <span>Checkbox</span>
            </label>
            <label className="radio">
              <input type="radio" name="rg" defaultChecked />
              <span>Radio A</span>
            </label>
            <label className="radio">
              <input type="radio" name="rg" />
              <span>Radio B</span>
            </label>
            <label className="switch">
              <input type="checkbox" role="switch" defaultChecked />
              <span>Switch</span>
            </label>
            <div className="qty" data-qty="">
              <button type="button" aria-label="Kurangi">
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
                  <path d="M5 12h14" />
                </svg>
              </button>
              <input type="number" defaultValue="6" min="0" max="999" aria-label="Jumlah" />
              <button type="button" aria-label="Tambah">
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
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </button>
            </div>
          </div>{' '}
          <div className="grid grid-2">
            <label className="option-card" style={{ position: 'relative' }}>
              <input type="radio" name="oc" defaultChecked />
              <span className="semibold">Option card</span>
              <span className="xs muted">Dipilih dengan :has(input:checked)</span>
            </label>
            <label className="dropzone">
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
              <span className="small semibold">Dropzone</span>
              <input className="sr-only" type="file" />
            </label>
          </div>{' '}
          <div className="otp" data-otp="" style={{ maxWidth: '340px' }}>
            <input inputMode="numeric" maxLength={1} aria-label="Digit 1" />
            <input inputMode="numeric" maxLength={1} aria-label="Digit 2" />
            <input inputMode="numeric" maxLength={1} aria-label="Digit 3" />
            <input inputMode="numeric" maxLength={1} aria-label="Digit 4" />
            <input inputMode="numeric" maxLength={1} aria-label="Digit 5" />
            <input inputMode="numeric" maxLength={1} aria-label="Digit 6" />
          </div>
        </section>{' '}
        <section className="doc-section" id="kartu">
          <div>
            <h2 className="h2">Kartu &amp; statistik</h2>
          </div>
          <div className="grid grid-4 keep-2">
            <div className="card stat">
              <div className="row between">
                <span className="stat__label">Omzet</span>
                <span className="icon-box icon-box--sm">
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
                    <path d="M3 3v18h18" />
                    <path d="M18 17V9M13 17V5M8 17v-3" />
                  </svg>
                </span>
              </div>
              <span className="stat__value">Rp 184,2 jt</span>
              <span className="stat__note t-success">↗ 18%</span>
            </div>
            <div className="card stat">
              <div className="row between">
                <span className="stat__label">Jatuh tempo</span>
                <span className="icon-box icon-box--sm">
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
              </div>
              <span className="stat__value">23</span>
              <span className="stat__note t-warning">Rp 41,8 jt</span>
            </div>
            <div className="card card--pad stack gap-2">
              <span className="icon-box icon-box--accent">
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
                  <path d="m7.5 4.27 9 5.15" />
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </span>
              <span className="semibold">Card pad</span>
            </div>
            <div className="card card--dark card--pad stack gap-2">
              <span className="icon-box icon-box--accent">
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
                  <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
                </svg>
              </span>
              <span className="semibold">Card dark</span>
            </div>
          </div>{' '}
          <div className="grid grid-4 keep-2">
            <Link className="product-card" href="/toko/produk">
              <div className="product-card__img">
                <img
                  src="/assets/img/produk/gamis-alesha.svg"
                  alt="Gamis Alesha"
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <span className="badge badge--gold">PO</span>
              </div>
              <div className="product-card__body">
                <span className="small semibold">Gamis Alesha</span>
                <span className="price-old">Rp 239.000</span>
                <span className="price">Rp 215.000</span>
              </div>
            </Link>
            <div className="stack gap-3">
              <div className="progress" role="progressbar" aria-valuenow={72} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress__bar" style={{ width: '72%' }} />
              </div>
              <div
                className="progress progress--gold"
                role="progressbar"
                aria-valuenow={92}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="progress__bar" style={{ width: '92%' }} />
              </div>
              <div
                className="progress progress--success"
                role="progressbar"
                aria-valuenow={100}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="progress__bar" style={{ width: '100%' }} />
              </div>
              <div className="kv">
                <span>Subtotal</span>
                <span>Rp 17.888.000</span>
              </div>
              <div className="kv kv--total">
                <span>Total</span>
                <span>Rp 24.300.000</span>
              </div>
            </div>
            <div className="stack gap-3">
              <div className="cell-user">
                <span className="avatar" aria-hidden="true">
                  NC
                </span>
                <div className="cell-user__meta">
                  <span className="semibold">Nisa Collection</span>
                  <span className="xs subtle">Reseller</span>
                </div>
              </div>
              <div className="cell-user">
                <span className="avatar avatar--accent" aria-hidden="true">
                  TZ
                </span>
                <div className="cell-user__meta">
                  <span className="semibold">Toko Zahwa</span>
                  <span className="xs subtle">Distributor</span>
                </div>
              </div>
              <div className="row gap-2">
                <span className="avatar" aria-hidden="true">
                  RA
                </span>
                <span className="avatar avatar--accent" aria-hidden="true">
                  NL
                </span>
                <span className="avatar avatar--lg" aria-hidden="true">
                  SN
                </span>
              </div>
            </div>
            <div className="stack gap-2">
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
                <span>Alert info</span>
              </div>
              <div className="alert alert--success">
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
                <span>Alert sukses</span>
              </div>
              <div className="alert alert--warning">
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
                <span>Alert peringatan</span>
              </div>
              <div className="alert alert--note">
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
                <span>Alert catatan</span>
              </div>
            </div>
          </div>
        </section>{' '}
        <section className="doc-section" id="data">
          <div>
            <h2 className="h2">Tabel &amp; navigasi data</h2>
            <p className="small muted mt-1">
              Bungkus tabel dengan <code className="code-tag">.table-wrap</code> supaya menggulir di HP.
            </p>
          </div>
          <div className="card">
            <div className="tabs" role="tablist" data-tabs="">
              <button className="tab" role="tab" id="sg-t0" aria-controls="sg-p0" aria-selected="true">
                Semua <span className="count">248</span>
              </button>
              <button className="tab" role="tab" id="sg-t1" aria-controls="sg-p1" aria-selected="false" tabIndex={-1}>
                Menunggu DP <span className="count">41</span>
              </button>
              <button className="tab" role="tab" id="sg-t2" aria-controls="sg-p2" aria-selected="false" tabIndex={-1}>
                Lunas <span className="count">31</span>
              </button>
            </div>
            <div className="table-wrap" id="sg-p0" role="tabpanel">
              <table className="table">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Mitra</th>
                    <th className="t-right">Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="semibold">PO-2B-0253</td>
                    <td>
                      <div className="cell-user">
                        <span className="avatar" aria-hidden="true">
                          NC
                        </span>
                        <div className="cell-user__meta">
                          <span className="semibold">Nisa Collection</span>
                          <span className="xs subtle">Reseller</span>
                        </div>
                      </div>
                    </td>
                    <td className="t-right num">Rp 2.122.000</td>
                    <td>
                      <span className="badge badge--success">DP lunas</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">PO-2B-0247</td>
                    <td>
                      <div className="cell-user">
                        <span className="avatar" aria-hidden="true">
                          AH
                        </span>
                        <div className="cell-user__meta">
                          <span className="semibold">Annisa Hijab</span>
                          <span className="xs subtle">Agen</span>
                        </div>
                      </div>
                    </td>
                    <td className="t-right num">Rp 7.560.000</td>
                    <td>
                      <span className="badge badge--warning">Menunggu DP</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="empty" id="sg-p1" role="tabpanel" hidden>
              <p>Panel 2</p>
            </div>
            <div className="empty" id="sg-p2" role="tabpanel" hidden>
              <p>Panel 3</p>
            </div>
            <div
              className="row between wrap gap-3"
              style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}
            >
              <span className="small muted">Menampilkan 1–8 dari 248</span>
              <nav className="pager" aria-label="Halaman">
                <a href="#" aria-label="Sebelumnya">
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
                </a>
                <a className="is-active" href="#" aria-current="page">
                  1
                </a>
                <a href="#">2</a>
                <a href="#">3</a>
                <span>…</span>
                <a href="#">31</a>
                <a href="#" aria-label="Berikutnya">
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
              </nav>
            </div>
          </div>
        </section>{' '}
        <section className="doc-section" id="navigasi">
          <div>
            <h2 className="h2">Navigasi &amp; langkah</h2>
          </div>
          <div className="segmented" role="tablist">
            <button role="tab" aria-selected="true">
              Bulanan
            </button>
            <button role="tab" aria-selected="false">
              Tahunan
            </button>
          </div>
          <nav className="steps">
            <span className="step is-done">
              <span className="step__num">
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
              </span>
              <span className="step__label small semibold">Profil</span>
            </span>
            <span className="step is-current">
              <span className="step__num">2</span>
              <span className="step__label small semibold">Harga</span>
            </span>
            <span className="step">
              <span className="step__num">3</span>
              <span className="step__label small semibold">Produk</span>
            </span>
            <span className="step">
              <span className="step__num">4</span>
              <span className="step__label small semibold">Mitra</span>
            </span>
          </nav>
          <div className="countdown" data-countdown="5400">
            <span>00</span>:<span>00</span>:<span>00</span>
          </div>
        </section>{' '}
        <section className="doc-section" id="overlay">
          <div>
            <h2 className="h2">Modal, sheet, toast</h2>
            <p className="small muted mt-1">
              Pakai <code className="code-tag">data-open="id"</code> dan <code className="code-tag">data-close</code>.
              Toast: <code className="code-tag">data-toast='&#123;"title":"…"&#125;'</code> atau{' '}
              <code className="code-tag">Prapesan.toast()</code>.
            </p>
          </div>
          <div className="row wrap gap-3">
            <button className="btn btn--primary" type="button" data-open="sg-modal">
              <span>Buka modal</span>
            </button>
            <button className="btn btn--secondary" type="button" data-open="sg-sheet">
              <span>Buka sheet</span>
            </button>
            <button
              className="btn btn--secondary"
              type="button"
              data-toast={'{"title":"Pembayaran dicatat","desc":"INV-0390 · Annisa Hijab"}'}
            >
              <span>Toast sukses</span>
            </button>
            <button
              className="btn btn--secondary"
              type="button"
              data-toast={'{"title":"Produk dihapus","tone":"light","action":"Urungkan"}'}
            >
              <span>Toast terang + aksi</span>
            </button>
            <button className="btn btn--accent" type="button" data-confetti-click="">
              <span>Konfeti</span>
            </button>
            <span className="small muted">
              atau tekan <span className="kbd">Ctrl</span> + <span className="kbd">K</span> di dashboard
            </span>
          </div>{' '}
          <div className="row wrap gap-4">
            <div className="skeleton" style={{ width: '220px', height: '16px' }} />
            <div className="skeleton" style={{ width: '44px', height: '44px', borderRadius: '50%' }} />
            <span className="spinner" />
          </div>{' '}
          <dialog className="modal" id="sg-modal" aria-labelledby="sg-modal-title">
            {' '}
            <div className="modal__head">
              <span className="icon-box icon-box--warning">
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              </span>
              <div className="stack gap-1">
                <h2 className="modal__title" id="sg-modal-title">
                  Tutup PO sekarang?
                </h2>
              </div>
              <button className="modal__close" data-close="" aria-label="Tutup">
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
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>{' '}
            <div className="modal__body">
              <p className="small muted">Contoh modal konfirmasi dengan ikon dan dua aksi.</p>
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" type="button" data-close="">
                <span>Batal</span>
              </button>
              <button className="btn btn--primary" type="button" data-close="">
                <span>Ya, tutup</span>
              </button>
            </div>{' '}
          </dialog>
          <dialog className="sheet" id="sg-sheet" aria-labelledby="sg-sheet-title">
            <span className="sheet__handle" aria-hidden="true" />
            <div className="row between gap-3" style={{ marginBottom: '14px' }}>
              <h2 className="h3" id="sg-sheet-title">
                Bottom sheet
              </h2>
              <button className="modal__close" data-close="" aria-label="Tutup">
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
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="small muted">Di HP muncul dari bawah, di desktop tampil seperti modal.</p>
            <button className="btn btn--primary btn--block" type="button" data-close="">
              <span>Tutup</span>
            </button>
          </dialog>
        </section>{' '}
        <section className="doc-section" id="ikon">
          <div>
            <h2 className="h2">Ikon</h2>
            <p className="small muted mt-1">
              59 ikon garis (path Lucide, ISC). Di Next.js pakai <code className="code-tag">lucide-react</code>; di
              Laravel pakai <code className="code-tag">blade-lucide-icons</code> atau komponen SVG.
            </p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(96px,1fr))', gap: '8px' }}>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M5 13a10 10 0 0 1 14 0" />
                <path d="M8.5 16.5a5 5 0 0 1 7 0" />
                <path d="M2 8.8a15 15 0 0 1 20 0" />
                <path d="M12 20h.01" />
              </svg>
              <span className="xs subtle">wifi</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <path d="M9 22V12h6v10" />
              </svg>
              <span className="xs subtle">home</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m7.5 4.27 9 5.15" />
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
              <span className="xs subtle">package</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                <circle cx="7.5" cy="7.5" r="1" />
              </svg>
              <span className="xs subtle">tag</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <span className="xs subtle">calendar</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span className="xs subtle">users</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span className="xs subtle">cart</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11" />
              </svg>
              <span className="xs subtle">receipt</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M3 3v18h18" />
                <path d="M18 17V9M13 17V5M8 17v-3" />
              </svg>
              <span className="xs subtle">chart</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />
              </svg>
              <span className="xs subtle">settings</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="20" height="14" x="2" y="5" rx="2" />
                <path d="M2 10h20" />
              </svg>
              <span className="xs subtle">card</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span className="xs subtle">search</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className="xs subtle">bell</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M5 12h14M12 5v14" />
              </svg>
              <span className="xs subtle">plus</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M5 12h14" />
              </svg>
              <span className="xs subtle">minus</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="xs subtle">chevR</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m6 9 6 6 6-6" />
              </svg>
              <span className="xs subtle">chevD</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span className="xs subtle">chevL</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m18 15-6-6-6 6" />
              </svg>
              <span className="xs subtle">chevU</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span className="xs subtle">check</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5M12 15V3" />
              </svg>
              <span className="xs subtle">download</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m17 8-5-5-5 5M12 3v12" />
              </svg>
              <span className="xs subtle">upload</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
              </svg>
              <span className="xs subtle">filter</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              <span className="xs subtle">arrowR</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="xs subtle">menu</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <span className="xs subtle">x</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
              <span className="xs subtle">layers</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
              </svg>
              <span className="xs subtle">file</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
              <span className="xs subtle">wallet</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
              <span className="xs subtle">truck</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="xs subtle">user</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span className="xs subtle">clock</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="5" height="5" x="3" y="3" rx="1" />
                <rect width="5" height="5" x="16" y="3" rx="1" />
                <rect width="5" height="5" x="3" y="16" rx="1" />
                <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
              </svg>
              <span className="xs subtle">qr</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
              <span className="xs subtle">chat</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span className="xs subtle">shield</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              <span className="xs subtle">link</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
              <span className="xs subtle">more</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" />
              </svg>
              <span className="xs subtle">image</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
              <span className="xs subtle">logout</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="14" height="14" x="8" y="8" rx="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span className="xs subtle">copy</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="xs subtle">eye</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
                <path d="M16 7h6v6" />
              </svg>
              <span className="xs subtle">trend</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
              </svg>
              <span className="xs subtle">sparkle</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
              <span className="xs subtle">grid</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="xs subtle">phone</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
              </svg>
              <span className="xs subtle">edit</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
              <span className="xs subtle">trash</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
              <span className="xs subtle">alert</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span className="xs subtle">info</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span className="xs subtle">heart</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
              </svg>
              <span className="xs subtle">share</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="xs subtle">pin</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z" />
              </svg>
              <span className="xs subtle">bank</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect width="12" height="8" x="6" y="14" />
              </svg>
              <span className="xs subtle">printer</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
              <span className="xs subtle">lock</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
              </svg>
              <span className="xs subtle">globe</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
              <span className="xs subtle">send</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18M3 15h18M9 3v18" />
              </svg>
              <span className="xs subtle">sheet</span>
            </div>
            <div className="card stack gap-2" style={{ alignItems: 'center', padding: '12px 6px' }}>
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
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="xs subtle">star</span>
            </div>
          </div>
        </section>{' '}
        <p className="xs subtle mt-8">Prapesan · Dibangun oleh selesaiin.web.id</p>
      </main>
    </>
  );
}
