import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Semua halaman' };

export default function Page() {
  return (
    <>
      {' '}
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
        <div className="section-head section-head--left" style={{ paddingTop: '48px', marginBottom: '8px' }}>
          <span className="eyebrow">Sitemap</span>
          <h1 className="display">Semua halaman</h1>
          <p className="lead">46 halaman statis. Klik untuk membuka; setiap halaman responsif desktop dan HP.</p>
        </div>{' '}
        <section className="doc-section" id="website-publik">
          <div>
            <h2 className="h2">Website publik</h2>
            <p className="small muted mt-1">5 halaman</p>
          </div>
          <div className="grid grid-3">
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/">
              <span className="stack">
                <span className="semibold small">Sistem pre order untuk UMKM</span>
                <span className="xs subtle mono">index.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/fitur">
              <span className="stack">
                <span className="semibold small">Fitur</span>
                <span className="xs subtle mono">fitur.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/harga">
              <span className="stack">
                <span className="semibold small">Harga</span>
                <span className="xs subtle mono">harga.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/demo">
              <span className="stack">
                <span className="semibold small">Jadwalkan demo</span>
                <span className="xs subtle mono">demo.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/404">
              <span className="stack">
                <span className="semibold small">Halaman tidak ditemukan</span>
                <span className="xs subtle mono">404.html</span>
              </span>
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
          </div>
        </section>
        <section className="doc-section" id="autentikasi-onboarding">
          <div>
            <h2 className="h2">Autentikasi &amp; onboarding</h2>
            <p className="small muted mt-1">9 halaman</p>
          </div>
          <div className="grid grid-3">
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/daftar">
              <span className="stack">
                <span className="semibold small">Daftar</span>
                <span className="xs subtle mono">daftar.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/masuk">
              <span className="stack">
                <span className="semibold small">Masuk</span>
                <span className="xs subtle mono">masuk.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/lupa-sandi">
              <span className="stack">
                <span className="semibold small">Lupa kata sandi</span>
                <span className="xs subtle mono">lupa-sandi.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/verifikasi">
              <span className="stack">
                <span className="semibold small">Verifikasi WhatsApp</span>
                <span className="xs subtle mono">verifikasi.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/onboarding-profil">
              <span className="stack">
                <span className="semibold small">Onboarding · Profil usaha</span>
                <span className="xs subtle mono">onboarding-profil.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/onboarding-harga">
              <span className="stack">
                <span className="semibold small">Onboarding · Level harga</span>
                <span className="xs subtle mono">onboarding-harga.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/onboarding-produk">
              <span className="stack">
                <span className="semibold small">Onboarding · Produk pertama</span>
                <span className="xs subtle mono">onboarding-produk.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/onboarding-mitra">
              <span className="stack">
                <span className="semibold small">Onboarding · Undang mitra</span>
                <span className="xs subtle mono">onboarding-mitra.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/onboarding-selesai">
              <span className="stack">
                <span className="semibold small">Toko siap</span>
                <span className="xs subtle mono">onboarding-selesai.html</span>
              </span>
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
          </div>
        </section>
        <section className="doc-section" id="dashboard-owner-app-">
          <div>
            <h2 className="h2">Dashboard owner (app/)</h2>
            <p className="small muted mt-1">19 halaman</p>
          </div>
          <div className="grid grid-3">
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app">
              <span className="stack">
                <span className="semibold small">Beranda</span>
                <span className="xs subtle mono">app/index.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/sesi-po">
              <span className="stack">
                <span className="semibold small">Sesi PO</span>
                <span className="xs subtle mono">app/sesi-po.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/sesi-po-detail">
              <span className="stack">
                <span className="semibold small">PO Lebaran · Batch 2</span>
                <span className="xs subtle mono">app/sesi-po-detail.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/sesi-po-baru">
              <span className="stack">
                <span className="semibold small">Buat sesi PO</span>
                <span className="xs subtle mono">app/sesi-po-baru.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/produk">
              <span className="stack">
                <span className="semibold small">Produk</span>
                <span className="xs subtle mono">app/produk.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/produk-kosong">
              <span className="stack">
                <span className="semibold small">Produk (kosong)</span>
                <span className="xs subtle mono">app/produk-kosong.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/produk-form">
              <span className="stack">
                <span className="semibold small">Edit produk</span>
                <span className="xs subtle mono">app/produk-form.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/level-harga">
              <span className="stack">
                <span className="semibold small">Level harga</span>
                <span className="xs subtle mono">app/level-harga.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/mitra">
              <span className="stack">
                <span className="semibold small">Mitra</span>
                <span className="xs subtle mono">app/mitra.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/mitra-detail">
              <span className="stack">
                <span className="semibold small">Annisa Hijab</span>
                <span className="xs subtle mono">app/mitra-detail.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/pesanan">
              <span className="stack">
                <span className="semibold small">Pesanan</span>
                <span className="xs subtle mono">app/pesanan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/pesanan-detail">
              <span className="stack">
                <span className="semibold small">PO-2B-0246</span>
                <span className="xs subtle mono">app/pesanan-detail.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/tagihan">
              <span className="stack">
                <span className="semibold small">Tagihan</span>
                <span className="xs subtle mono">app/tagihan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/rekap">
              <span className="stack">
                <span className="semibold small">Rekap produksi</span>
                <span className="xs subtle mono">app/rekap.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/laporan">
              <span className="stack">
                <span className="semibold small">Laporan</span>
                <span className="xs subtle mono">app/laporan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/pengaturan">
              <span className="stack">
                <span className="semibold small">Pengaturan</span>
                <span className="xs subtle mono">app/pengaturan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/pengaturan-tim">
              <span className="stack">
                <span className="semibold small">Tim &amp; akses</span>
                <span className="xs subtle mono">app/pengaturan-tim.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/langganan">
              <span className="stack">
                <span className="semibold small">Langganan</span>
                <span className="xs subtle mono">app/langganan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/app/memuat">
              <span className="stack">
                <span className="semibold small">Memuat (skeleton)</span>
                <span className="xs subtle mono">app/memuat.html</span>
              </span>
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
          </div>
        </section>
        <section className="doc-section" id="portal-reseller-toko-">
          <div>
            <h2 className="h2">Portal reseller (toko/)</h2>
            <p className="small muted mt-1">11 halaman</p>
          </div>
          <div className="grid grid-3">
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko">
              <span className="stack">
                <span className="semibold small">Katalog Nurra Label</span>
                <span className="xs subtle mono">toko/index.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/gabung">
              <span className="stack">
                <span className="semibold small">Gabung jadi mitra Nurra Label</span>
                <span className="xs subtle mono">toko/gabung.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/produk">
              <span className="stack">
                <span className="semibold small">Gamis Alesha</span>
                <span className="xs subtle mono">toko/produk.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/keranjang">
              <span className="stack">
                <span className="semibold small">Keranjang</span>
                <span className="xs subtle mono">toko/keranjang.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/checkout">
              <span className="stack">
                <span className="semibold small">Checkout</span>
                <span className="xs subtle mono">toko/checkout.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/bayar">
              <span className="stack">
                <span className="semibold small">Bayar DP</span>
                <span className="xs subtle mono">toko/bayar.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/sukses">
              <span className="stack">
                <span className="semibold small">Pembayaran berhasil</span>
                <span className="xs subtle mono">toko/sukses.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/pesanan">
              <span className="stack">
                <span className="semibold small">Pesanan saya</span>
                <span className="xs subtle mono">toko/pesanan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/tagihan">
              <span className="stack">
                <span className="semibold small">Tagihan saya</span>
                <span className="xs subtle mono">toko/tagihan.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/akun">
              <span className="stack">
                <span className="semibold small">Akun saya</span>
                <span className="xs subtle mono">toko/akun.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/toko/notifikasi">
              <span className="stack">
                <span className="semibold small">Notifikasi</span>
                <span className="xs subtle mono">toko/notifikasi.html</span>
              </span>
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
          </div>
        </section>
        <section className="doc-section" id="dokumentasi">
          <div>
            <h2 className="h2">Dokumentasi</h2>
            <p className="small muted mt-1">2 halaman</p>
          </div>
          <div className="grid grid-3">
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/styleguide">
              <span className="stack">
                <span className="semibold small">Styleguide</span>
                <span className="xs subtle mono">styleguide.html</span>
              </span>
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
            <Link className="card row between gap-3" style={{ padding: '14px 16px' }} href="/sitemap">
              <span className="stack">
                <span className="semibold small">Semua halaman</span>
                <span className="xs subtle mono">sitemap.html</span>
              </span>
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
          </div>
        </section>
      </main>{' '}
    </>
  );
}
