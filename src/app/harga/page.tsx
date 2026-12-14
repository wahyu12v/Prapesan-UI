import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Harga' };

export default function Page() {
  return (
    <SiteShell active="Harga">
      {' '}
      <section className="hero" style={{ paddingBottom: '24px' }}>
        <div className="container section-head" style={{ marginBottom: '0' }}>
          <span className="eyebrow">Harga</span>
          <h1 className="display">Harga ramah UMKM, ada batas atasnya</h1>
          <p className="lead">Semua paket bisa dicoba gratis 14 hari. Tanpa kartu kredit.</p>
          <div className="segmented" role="tablist">
            <button role="tab" aria-selected="true">
              Bulanan
            </button>
            <button role="tab" aria-selected="false">
              Tahunan · hemat 2 bulan
            </button>
          </div>
        </div>
      </section>{' '}
      <section className="section" style={{ paddingTop: '32px' }}>
        <div className="container">
          <div className="grid grid-3" style={{ alignItems: 'stretch' }}>
            <article className="card plan">
              <div className="row between">
                <h3 className="h3">Mulai</h3>
              </div>
              <p className="small muted">UMKM yang baru mulai merapikan PO dari chat dan form.</p>
              <div className="stack gap-2">
                <span className="plan__price">Gratis</span>
                <span className="xs subtle">1% omzet, maks. Rp 99.000/bulan</span>
              </div>
              <Link className="btn btn--secondary btn--block" href="/daftar">
                <span>Mulai gratis</span>
              </Link>
              <ul className="feature-list">
                <li>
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
                  <span>Katalog &amp; form pesanan</span>
                </li>
                <li>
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
                  <span>Rekap pesanan otomatis</span>
                </li>
                <li>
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
                  <span>Invoice digital</span>
                </li>
                <li>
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
                  <span>Hingga 3 level harga</span>
                </li>
              </ul>
            </article>
            <article className="card plan plan--featured">
              <div className="row between">
                <h3 className="h3">Usaha</h3>
                <span className="badge badge--gold">Paling cocok untuk UMKM</span>
              </div>
              <p className="small muted">UMKM dengan PO rutin dan jaringan reseller.</p>
              <div className="stack gap-2">
                <span className="plan__price">Rp 249.000</span>
                <span className="xs subtle">+ 0,3% omzet, maks. Rp 749.000/bulan</span>
              </div>
              <Link className="btn btn--primary btn--block" href="/daftar">
                <span>Coba gratis 14 hari</span>
              </Link>
              <ul className="feature-list">
                <li>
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
                  <span>Semua fitur Mulai</span>
                </li>
                <li>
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
                  <span>Level harga tak terbatas</span>
                </li>
                <li>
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
                  <span>DP, cicilan, pelunasan otomatis</span>
                </li>
                <li>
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
                  <span>Rekap produksi per varian</span>
                </li>
                <li>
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
                  <span>Notifikasi WhatsApp</span>
                </li>
                <li>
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
                  <span>Pendampingan setup</span>
                </li>
              </ul>
            </article>
            <article className="card plan">
              <div className="row between">
                <h3 className="h3">Jaringan</h3>
              </div>
              <p className="small muted">Agen &amp; distributor yang menjual ulang ke reseller.</p>
              <div className="stack gap-2">
                <span className="plan__price">Rp 149.000</span>
                <span className="xs subtle">+ 1% omzet, maks. Rp 249.000/bulan</span>
              </div>
              <Link className="btn btn--secondary btn--block" href="/daftar">
                <span>Pilih Jaringan</span>
              </Link>
              <ul className="feature-list">
                <li>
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
                  <span>Katalog &amp; harga untuk reseller kamu</span>
                </li>
                <li>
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
                  <span>Pesan ulang ke pemasok 1 klik</span>
                </li>
                <li>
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
                  <span>Laporan per reseller</span>
                </li>
                <li>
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
                  <span>Domain sendiri (add-on)</span>
                </li>
              </ul>
            </article>
          </div>
          <div className="card card--dark on-dark mt-6" data-calc="" style={{ padding: '28px 32px' }}>
            <div className="row wrap gap-8">
              <div className="stack gap-4 grow" style={{ minWidth: '260px' }}>
                <div className="row between semibold">
                  <label htmlFor="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                  <span className="num" style={{ color: 'var(--accent)' }} data-calc-omzet="">
                    Rp 50.000.000
                  </span>
                </div>
                <input
                  className="range"
                  id="calc-omzet"
                  type="range"
                  min="5"
                  max="250"
                  step="5"
                  defaultValue="50"
                  aria-label="Omzet per bulan dalam juta rupiah"
                />
                <div className="row between xs subtle">
                  <span>Rp 5 jt</span>
                  <span>Rp 250 jt</span>
                </div>
              </div>
              <div
                className="stack gap-1"
                style={{ padding: '16px 22px', borderRadius: '14px', background: '#fff', color: 'var(--text)' }}
              >
                <span className="xs subtle">Estimasi paket Usaha</span>
                <span className="h2 num" data-calc-fee="">
                  Rp 399.000 / bulan
                </span>
                <span className="xs muted" data-calc-pct="" />
              </div>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Bandingkan paket</span>
            <h2 className="h1">Detail fitur per paket</h2>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Fitur</th>
                    <th className="t-center">Mulai</th>
                    <th className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      Usaha
                    </th>
                    <th className="t-center">Jaringan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="semibold">Produk &amp; varian</td>
                    <td className="t-center" style={{}}>
                      Hingga 50
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      Tak terbatas
                    </td>
                    <td className="t-center" style={{}}>
                      Tak terbatas
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Level harga</td>
                    <td className="t-center" style={{}}>
                      3
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      Tak terbatas
                    </td>
                    <td className="t-center" style={{}}>
                      5
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Sesi PO aktif bersamaan</td>
                    <td className="t-center" style={{}}>
                      1
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      Tak terbatas
                    </td>
                    <td className="t-center" style={{}}>
                      3
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Pembayaran VA &amp; QRIS</td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">DP, cicilan, pelunasan</td>
                    <td className="t-center" style={{}}>
                      DP saja
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Rekap produksi per varian</td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Notifikasi WhatsApp otomatis</td>
                    <td className="t-center" style={{}}>
                      <span className="subtle" aria-label="Tidak">
                        —
                      </span>
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Import Excel</td>
                    <td className="t-center" style={{}}>
                      <span className="subtle" aria-label="Tidak">
                        —
                      </span>
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Anggota tim</td>
                    <td className="t-center" style={{}}>
                      1
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      5
                    </td>
                    <td className="t-center" style={{}}>
                      3
                    </td>
                  </tr>
                  <tr>
                    <td className="semibold">Pendampingan setup</td>
                    <td className="t-center" style={{}}>
                      <span className="subtle" aria-label="Tidak">
                        —
                      </span>
                    </td>
                    <td className="t-center" style={{ background: 'var(--c-yellow-soft)' }}>
                      <span className="t-success" aria-label="Ya">
                        <svg
                          className="ic"
                          style={{ margin: 'auto' }}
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
                    </td>
                    <td className="t-center" style={{}}>
                      <span className="subtle" aria-label="Tidak">
                        —
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Add-on</span>
            <h2 className="h1">Tambahan sesuai kebutuhan</h2>
          </div>
          <div className="grid grid-4">
            <article className="card card--pad stack gap-3">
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                </svg>
              </span>
              <h3 className="h4">Domain sendiri</h3>
              <p className="small muted">toko.usahakamu.id</p>
              <span className="semibold">Rp 50.000 / bulan</span>
            </article>
            <article className="card card--pad stack gap-3">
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
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
              </span>
              <h3 className="h4">Nomor WhatsApp sendiri</h3>
              <p className="small muted">Notifikasi dari nomor usaha</p>
              <span className="semibold">Rp 75.000 / bulan</span>
            </article>
            <article className="card card--pad stack gap-3">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <h3 className="h4">Anggota tim tambahan</h3>
              <p className="small muted">Per orang</p>
              <span className="semibold">Rp 25.000 / bulan</span>
            </article>
            <article className="card card--pad stack gap-3">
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
              <h3 className="h4">Setup penuh oleh tim</h3>
              <p className="small muted">Input produk &amp; migrasi data</p>
              <span className="semibold">Rp 500.000 sekali</span>
            </article>
          </div>
        </div>
      </section>{' '}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="h1">Soal biaya, biar jelas dari awal</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>
                Saya bukan orang IT, bisa pakai?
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
              </summary>
              <p>
                Bisa. Kalau kamu bisa pakai WhatsApp dan Excel, kamu bisa pakai Prapesan. Tim kami bantu setup di awal,
                termasuk memindahkan data dari spreadsheet.
              </p>
            </details>
            <details>
              <summary>
                Usaha saya kuliner, bukan fashion. Cocok?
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
              </summary>
              <p>
                Cocok. Varian bisa berupa ukuran &amp; warna, rasa &amp; isi paket, atau tanggal kirim. Selama usahamu
                terima pesanan dulu lalu produksi, Prapesan bisa dipakai.
              </p>
            </details>
            <details>
              <summary>
                Bagaimana reseller membayar DP dan pelunasan?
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
              </summary>
              <p>
                Lewat Virtual Account atau QRIS. Status lunas tercatat otomatis, pengingat pelunasan dikirim lewat
                WhatsApp. Transfer manual tetap bisa dicatat.
              </p>
            </details>
            <details>
              <summary>
                Apakah data usaha saya aman dan terpisah?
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
              </summary>
              <p>
                Ya. Setiap toko punya data sendiri yang terisolasi, dan akses tim diatur per peran (Owner, Admin,
                Gudang).
              </p>
            </details>
            <details>
              <summary>
                Apa yang terjadi setelah uji coba 14 hari?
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
              </summary>
              <p>Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.</p>
            </details>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
