import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Onboarding · Undang mitra' };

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
            <span className="small muted">Langkah 4 dari 4</span>
            <div style={{ width: '160px' }}>
              <div
                className="progress"
                role="progressbar"
                aria-valuenow={100}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres setup"
              >
                <div className="progress__bar" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
          <Link className="small semibold" href="/app">
            Lewati dulu
          </Link>
        </header>{' '}
        <main className="onboard__body">
          <nav className="steps" aria-label="Langkah setup">
            <Link className="step is-done" href="/onboarding-profil">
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
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Profil usaha</span>
                <span className="xs subtle">Nama, jenis usaha, kontak</span>
              </span>
            </Link>
            <Link className="step is-done" href="/onboarding-harga">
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
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Level harga</span>
                <span className="xs subtle">Agen, reseller, member</span>
              </span>
            </Link>
            <Link className="step is-done" href="/onboarding-produk">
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
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Produk pertama</span>
                <span className="xs subtle">Import Excel atau manual</span>
              </span>
            </Link>
            <Link className="step is-current" href="/onboarding-mitra" aria-current="step">
              <span className="step__num">4</span>
              <span className="step__label stack" style={{ lineHeight: '1.3' }}>
                <span className="small semibold">Undang mitra</span>
                <span className="xs subtle">Bagikan link toko</span>
              </span>
            </Link>
          </nav>{' '}
          <section className="card card--pad stack gap-6" style={{ padding: '32px' }}>
            <div className="stack gap-2">
              <h1 className="h1">Undang agen &amp; reseller</h1>
              <p className="muted">
                Bagikan link toko. Reseller yang daftar otomatis masuk level Reseller; agen menunggu persetujuanmu.
              </p>
            </div>{' '}
            <div className="row start wrap gap-6">
              <div className="stack gap-4 grow" style={{ minWidth: '260px' }}>
                {' '}
                <div className="field">
                  <span className="label">Link toko</span>
                  <div className="row gap-2">
                    <div className="input row grow" style={{ background: 'var(--surface-2)' }}>
                      nurralabel.prapesan.id/gabung
                    </div>
                    <button
                      className="btn btn--secondary"
                      type="button"
                      data-copy="https://nurralabel.prapesan.id/gabung"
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
                        <rect width="14" height="14" x="8" y="8" rx="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                      <span>Salin</span>
                    </button>
                  </div>
                </div>{' '}
                <div className="field">
                  <label className="label" htmlFor="f-dz9mk2">
                    Pesan undangan
                  </label>
                  <textarea
                    className="textarea"
                    id="f-dz9mk2"
                    name="f-dz9mk2"
                    defaultValue="Assalamualaikum kak, Nurra Label sekarang pakai sistem PO baru. Daftar jadi reseller di link ini ya, harga & stok langsung kelihatan: nurralabel.prapesan.id/gabung"
                  />
                </div>{' '}
                <div className="row wrap gap-3">
                  <button data-act="invite-wa" className="btn btn--primary" type="button">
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
                    <span>Kirim ke WhatsApp</span>
                  </button>
                  <button data-act="choose-file" data-accept=".xlsx,.xls,.csv" data-done="48 kontak diimpor, undangan siap dikirim" className="btn btn--secondary" type="button">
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
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M3 9h18M3 15h18M9 3v18" />
                    </svg>
                    <span>Import kontak Excel</span>
                  </button>
                </div>
              </div>{' '}
              <div
                className="card card--flat stack gap-3"
                style={{ padding: '20px', alignItems: 'center', width: '220px' }}
              >
                <svg className="qr" viewBox="0 0 29 29" role="img" aria-label="Kode QR link gabung">
                  <g fill="#14213D">
                    <rect x="9" y="0" width="1" height="1" />
                    <rect x="15" y="0" width="1" height="1" />
                    <rect x="16" y="0" width="1" height="1" />
                    <rect x="19" y="0" width="1" height="1" />
                    <rect x="20" y="0" width="1" height="1" />
                    <rect x="11" y="1" width="1" height="1" />
                    <rect x="13" y="1" width="1" height="1" />
                    <rect x="17" y="1" width="1" height="1" />
                    <rect x="18" y="1" width="1" height="1" />
                    <rect x="8" y="2" width="1" height="1" />
                    <rect x="11" y="2" width="1" height="1" />
                    <rect x="12" y="2" width="1" height="1" />
                    <rect x="15" y="2" width="1" height="1" />
                    <rect x="18" y="2" width="1" height="1" />
                    <rect x="8" y="3" width="1" height="1" />
                    <rect x="12" y="3" width="1" height="1" />
                    <rect x="14" y="3" width="1" height="1" />
                    <rect x="17" y="3" width="1" height="1" />
                    <rect x="19" y="3" width="1" height="1" />
                    <rect x="20" y="3" width="1" height="1" />
                    <rect x="14" y="4" width="1" height="1" />
                    <rect x="15" y="4" width="1" height="1" />
                    <rect x="16" y="4" width="1" height="1" />
                    <rect x="8" y="5" width="1" height="1" />
                    <rect x="13" y="5" width="1" height="1" />
                    <rect x="16" y="5" width="1" height="1" />
                    <rect x="17" y="5" width="1" height="1" />
                    <rect x="18" y="5" width="1" height="1" />
                    <rect x="19" y="5" width="1" height="1" />
                    <rect x="20" y="5" width="1" height="1" />
                    <rect x="8" y="6" width="1" height="1" />
                    <rect x="9" y="6" width="1" height="1" />
                    <rect x="10" y="6" width="1" height="1" />
                    <rect x="16" y="6" width="1" height="1" />
                    <rect x="17" y="6" width="1" height="1" />
                    <rect x="19" y="6" width="1" height="1" />
                    <rect x="9" y="7" width="1" height="1" />
                    <rect x="12" y="7" width="1" height="1" />
                    <rect x="14" y="7" width="1" height="1" />
                    <rect x="15" y="7" width="1" height="1" />
                    <rect x="18" y="7" width="1" height="1" />
                    <rect x="19" y="7" width="1" height="1" />
                    <rect x="2" y="8" width="1" height="1" />
                    <rect x="3" y="8" width="1" height="1" />
                    <rect x="4" y="8" width="1" height="1" />
                    <rect x="5" y="8" width="1" height="1" />
                    <rect x="7" y="8" width="1" height="1" />
                    <rect x="12" y="8" width="1" height="1" />
                    <rect x="13" y="8" width="1" height="1" />
                    <rect x="14" y="8" width="1" height="1" />
                    <rect x="24" y="8" width="1" height="1" />
                    <rect x="28" y="8" width="1" height="1" />
                    <rect x="6" y="9" width="1" height="1" />
                    <rect x="8" y="9" width="1" height="1" />
                    <rect x="10" y="9" width="1" height="1" />
                    <rect x="11" y="9" width="1" height="1" />
                    <rect x="12" y="9" width="1" height="1" />
                    <rect x="16" y="9" width="1" height="1" />
                    <rect x="22" y="9" width="1" height="1" />
                    <rect x="25" y="9" width="1" height="1" />
                    <rect x="26" y="9" width="1" height="1" />
                    <rect x="27" y="9" width="1" height="1" />
                    <rect x="1" y="10" width="1" height="1" />
                    <rect x="2" y="10" width="1" height="1" />
                    <rect x="4" y="10" width="1" height="1" />
                    <rect x="5" y="10" width="1" height="1" />
                    <rect x="7" y="10" width="1" height="1" />
                    <rect x="8" y="10" width="1" height="1" />
                    <rect x="11" y="10" width="1" height="1" />
                    <rect x="12" y="10" width="1" height="1" />
                    <rect x="13" y="10" width="1" height="1" />
                    <rect x="14" y="10" width="1" height="1" />
                    <rect x="15" y="10" width="1" height="1" />
                    <rect x="16" y="10" width="1" height="1" />
                    <rect x="17" y="10" width="1" height="1" />
                    <rect x="20" y="10" width="1" height="1" />
                    <rect x="21" y="10" width="1" height="1" />
                    <rect x="22" y="10" width="1" height="1" />
                    <rect x="24" y="10" width="1" height="1" />
                    <rect x="25" y="10" width="1" height="1" />
                    <rect x="28" y="10" width="1" height="1" />
                    <rect x="0" y="11" width="1" height="1" />
                    <rect x="4" y="11" width="1" height="1" />
                    <rect x="5" y="11" width="1" height="1" />
                    <rect x="7" y="11" width="1" height="1" />
                    <rect x="10" y="11" width="1" height="1" />
                    <rect x="13" y="11" width="1" height="1" />
                    <rect x="18" y="11" width="1" height="1" />
                    <rect x="20" y="11" width="1" height="1" />
                    <rect x="22" y="11" width="1" height="1" />
                    <rect x="23" y="11" width="1" height="1" />
                    <rect x="25" y="11" width="1" height="1" />
                    <rect x="0" y="12" width="1" height="1" />
                    <rect x="1" y="12" width="1" height="1" />
                    <rect x="11" y="12" width="1" height="1" />
                    <rect x="13" y="12" width="1" height="1" />
                    <rect x="14" y="12" width="1" height="1" />
                    <rect x="21" y="12" width="1" height="1" />
                    <rect x="22" y="12" width="1" height="1" />
                    <rect x="24" y="12" width="1" height="1" />
                    <rect x="28" y="12" width="1" height="1" />
                    <rect x="2" y="13" width="1" height="1" />
                    <rect x="3" y="13" width="1" height="1" />
                    <rect x="4" y="13" width="1" height="1" />
                    <rect x="6" y="13" width="1" height="1" />
                    <rect x="7" y="13" width="1" height="1" />
                    <rect x="12" y="13" width="1" height="1" />
                    <rect x="13" y="13" width="1" height="1" />
                    <rect x="14" y="13" width="1" height="1" />
                    <rect x="19" y="13" width="1" height="1" />
                    <rect x="20" y="13" width="1" height="1" />
                    <rect x="21" y="13" width="1" height="1" />
                    <rect x="22" y="13" width="1" height="1" />
                    <rect x="24" y="13" width="1" height="1" />
                    <rect x="26" y="13" width="1" height="1" />
                    <rect x="27" y="13" width="1" height="1" />
                    <rect x="28" y="13" width="1" height="1" />
                    <rect x="2" y="14" width="1" height="1" />
                    <rect x="3" y="14" width="1" height="1" />
                    <rect x="6" y="14" width="1" height="1" />
                    <rect x="7" y="14" width="1" height="1" />
                    <rect x="8" y="14" width="1" height="1" />
                    <rect x="9" y="14" width="1" height="1" />
                    <rect x="10" y="14" width="1" height="1" />
                    <rect x="15" y="14" width="1" height="1" />
                    <rect x="16" y="14" width="1" height="1" />
                    <rect x="17" y="14" width="1" height="1" />
                    <rect x="19" y="14" width="1" height="1" />
                    <rect x="22" y="14" width="1" height="1" />
                    <rect x="0" y="15" width="1" height="1" />
                    <rect x="1" y="15" width="1" height="1" />
                    <rect x="2" y="15" width="1" height="1" />
                    <rect x="3" y="15" width="1" height="1" />
                    <rect x="10" y="15" width="1" height="1" />
                    <rect x="11" y="15" width="1" height="1" />
                    <rect x="13" y="15" width="1" height="1" />
                    <rect x="14" y="15" width="1" height="1" />
                    <rect x="21" y="15" width="1" height="1" />
                    <rect x="26" y="15" width="1" height="1" />
                    <rect x="27" y="15" width="1" height="1" />
                    <rect x="28" y="15" width="1" height="1" />
                    <rect x="2" y="16" width="1" height="1" />
                    <rect x="3" y="16" width="1" height="1" />
                    <rect x="4" y="16" width="1" height="1" />
                    <rect x="5" y="16" width="1" height="1" />
                    <rect x="6" y="16" width="1" height="1" />
                    <rect x="7" y="16" width="1" height="1" />
                    <rect x="10" y="16" width="1" height="1" />
                    <rect x="12" y="16" width="1" height="1" />
                    <rect x="15" y="16" width="1" height="1" />
                    <rect x="16" y="16" width="1" height="1" />
                    <rect x="18" y="16" width="1" height="1" />
                    <rect x="19" y="16" width="1" height="1" />
                    <rect x="27" y="16" width="1" height="1" />
                    <rect x="28" y="16" width="1" height="1" />
                    <rect x="0" y="17" width="1" height="1" />
                    <rect x="12" y="17" width="1" height="1" />
                    <rect x="15" y="17" width="1" height="1" />
                    <rect x="16" y="17" width="1" height="1" />
                    <rect x="18" y="17" width="1" height="1" />
                    <rect x="21" y="17" width="1" height="1" />
                    <rect x="23" y="17" width="1" height="1" />
                    <rect x="26" y="17" width="1" height="1" />
                    <rect x="2" y="18" width="1" height="1" />
                    <rect x="3" y="18" width="1" height="1" />
                    <rect x="5" y="18" width="1" height="1" />
                    <rect x="8" y="18" width="1" height="1" />
                    <rect x="14" y="18" width="1" height="1" />
                    <rect x="19" y="18" width="1" height="1" />
                    <rect x="21" y="18" width="1" height="1" />
                    <rect x="23" y="18" width="1" height="1" />
                    <rect x="24" y="18" width="1" height="1" />
                    <rect x="26" y="18" width="1" height="1" />
                    <rect x="27" y="18" width="1" height="1" />
                    <rect x="28" y="18" width="1" height="1" />
                    <rect x="3" y="19" width="1" height="1" />
                    <rect x="4" y="19" width="1" height="1" />
                    <rect x="5" y="19" width="1" height="1" />
                    <rect x="8" y="19" width="1" height="1" />
                    <rect x="10" y="19" width="1" height="1" />
                    <rect x="11" y="19" width="1" height="1" />
                    <rect x="12" y="19" width="1" height="1" />
                    <rect x="14" y="19" width="1" height="1" />
                    <rect x="22" y="19" width="1" height="1" />
                    <rect x="23" y="19" width="1" height="1" />
                    <rect x="26" y="19" width="1" height="1" />
                    <rect x="28" y="19" width="1" height="1" />
                    <rect x="0" y="20" width="1" height="1" />
                    <rect x="2" y="20" width="1" height="1" />
                    <rect x="6" y="20" width="1" height="1" />
                    <rect x="7" y="20" width="1" height="1" />
                    <rect x="8" y="20" width="1" height="1" />
                    <rect x="13" y="20" width="1" height="1" />
                    <rect x="17" y="20" width="1" height="1" />
                    <rect x="18" y="20" width="1" height="1" />
                    <rect x="25" y="20" width="1" height="1" />
                    <rect x="26" y="20" width="1" height="1" />
                    <rect x="27" y="20" width="1" height="1" />
                    <rect x="28" y="20" width="1" height="1" />
                    <rect x="9" y="21" width="1" height="1" />
                    <rect x="10" y="21" width="1" height="1" />
                    <rect x="11" y="21" width="1" height="1" />
                    <rect x="16" y="21" width="1" height="1" />
                    <rect x="17" y="21" width="1" height="1" />
                    <rect x="18" y="21" width="1" height="1" />
                    <rect x="19" y="21" width="1" height="1" />
                    <rect x="20" y="21" width="1" height="1" />
                    <rect x="23" y="21" width="1" height="1" />
                    <rect x="25" y="21" width="1" height="1" />
                    <rect x="9" y="22" width="1" height="1" />
                    <rect x="10" y="22" width="1" height="1" />
                    <rect x="14" y="22" width="1" height="1" />
                    <rect x="15" y="22" width="1" height="1" />
                    <rect x="16" y="22" width="1" height="1" />
                    <rect x="19" y="22" width="1" height="1" />
                    <rect x="20" y="22" width="1" height="1" />
                    <rect x="21" y="22" width="1" height="1" />
                    <rect x="22" y="22" width="1" height="1" />
                    <rect x="24" y="22" width="1" height="1" />
                    <rect x="25" y="22" width="1" height="1" />
                    <rect x="26" y="22" width="1" height="1" />
                    <rect x="27" y="22" width="1" height="1" />
                    <rect x="28" y="22" width="1" height="1" />
                    <rect x="8" y="23" width="1" height="1" />
                    <rect x="10" y="23" width="1" height="1" />
                    <rect x="11" y="23" width="1" height="1" />
                    <rect x="27" y="23" width="1" height="1" />
                    <rect x="11" y="24" width="1" height="1" />
                    <rect x="15" y="24" width="1" height="1" />
                    <rect x="16" y="24" width="1" height="1" />
                    <rect x="17" y="24" width="1" height="1" />
                    <rect x="20" y="24" width="1" height="1" />
                    <rect x="22" y="24" width="1" height="1" />
                    <rect x="23" y="24" width="1" height="1" />
                    <rect x="28" y="24" width="1" height="1" />
                    <rect x="8" y="25" width="1" height="1" />
                    <rect x="10" y="25" width="1" height="1" />
                    <rect x="11" y="25" width="1" height="1" />
                    <rect x="12" y="25" width="1" height="1" />
                    <rect x="14" y="25" width="1" height="1" />
                    <rect x="15" y="25" width="1" height="1" />
                    <rect x="16" y="25" width="1" height="1" />
                    <rect x="17" y="25" width="1" height="1" />
                    <rect x="18" y="25" width="1" height="1" />
                    <rect x="20" y="25" width="1" height="1" />
                    <rect x="21" y="25" width="1" height="1" />
                    <rect x="22" y="25" width="1" height="1" />
                    <rect x="23" y="25" width="1" height="1" />
                    <rect x="26" y="25" width="1" height="1" />
                    <rect x="27" y="25" width="1" height="1" />
                    <rect x="28" y="25" width="1" height="1" />
                    <rect x="10" y="26" width="1" height="1" />
                    <rect x="12" y="26" width="1" height="1" />
                    <rect x="13" y="26" width="1" height="1" />
                    <rect x="16" y="26" width="1" height="1" />
                    <rect x="19" y="26" width="1" height="1" />
                    <rect x="20" y="26" width="1" height="1" />
                    <rect x="21" y="26" width="1" height="1" />
                    <rect x="23" y="26" width="1" height="1" />
                    <rect x="24" y="26" width="1" height="1" />
                    <rect x="26" y="26" width="1" height="1" />
                    <rect x="8" y="27" width="1" height="1" />
                    <rect x="9" y="27" width="1" height="1" />
                    <rect x="12" y="27" width="1" height="1" />
                    <rect x="16" y="27" width="1" height="1" />
                    <rect x="17" y="27" width="1" height="1" />
                    <rect x="19" y="27" width="1" height="1" />
                    <rect x="27" y="27" width="1" height="1" />
                    <rect x="9" y="28" width="1" height="1" />
                    <rect x="12" y="28" width="1" height="1" />
                    <rect x="13" y="28" width="1" height="1" />
                    <rect x="16" y="28" width="1" height="1" />
                    <rect x="18" y="28" width="1" height="1" />
                    <rect x="22" y="28" width="1" height="1" />
                    <rect x="23" y="28" width="1" height="1" />
                    <rect x="25" y="28" width="1" height="1" />
                    <rect x="0.5" y="0.5" width="6" height="6" fill="none" stroke="#14213D" />
                    <rect x="2" y="2" width="3" height="3" />
                    <rect x="22.5" y="0.5" width="6" height="6" fill="none" stroke="#14213D" />
                    <rect x="24" y="2" width="3" height="3" />
                    <rect x="0.5" y="22.5" width="6" height="6" fill="none" stroke="#14213D" />
                    <rect x="2" y="24" width="3" height="3" />
                  </g>
                  <rect x="12" y="12" width="5" height="5" rx="1" fill="#FDE68A" stroke="#14213D" strokeWidth=".4" />
                </svg>
                <span className="small semibold">Scan untuk gabung</span>
                <button data-act="poster-qr" className="btn btn--secondary btn--sm" type="button">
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
                  <span>Unduh poster QR</span>
                </button>
              </div>
            </div>{' '}
            <div className="row between">
              <Link className="btn btn--secondary" href="/onboarding-produk">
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
                <span>Kembali</span>
              </Link>
              <Link className="btn btn--primary" href="/onboarding-selesai">
                <span>Selesai</span>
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
