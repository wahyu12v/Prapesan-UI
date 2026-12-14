import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pengaturan' };

export default function Page() {
  return (
    <AppShell active="Pengaturan" heading={<>Pengaturan</>} sub={<>Atur toko, metode bayar, dan tim kamu.</>}>
      <div className="layout-aside layout-aside--left">
        <nav className="sub-nav" aria-label="Pengaturan">
          <Link href="/app/pengaturan" aria-current="page">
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
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <path d="M9 22V12h6v10" />
            </svg>
            Profil toko
          </Link>
          <Link href="/app/pengaturan#bayar">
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
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
              <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
            </svg>
            Pembayaran
          </Link>
          <a href="/app/">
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
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
              <circle cx="17" cy="18" r="2" />
              <circle cx="7" cy="18" r="2" />
            </svg>
            Pengiriman
          </a>
          <a href="/app/">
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
            Notifikasi WhatsApp
          </a>
          <Link href="/app/pengaturan-tim">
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
            Tim &amp; akses
          </Link>
          <a href="/app/">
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
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
            </svg>
            Domain
          </a>
        </nav>
        <div className="stack gap-6">
          {' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Profil toko</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <div className="row gap-4">
                <span className="avatar avatar--lg avatar--accent" aria-hidden="true">
                  NL
                </span>
                <button data-act="choose-file" data-accept="image/*" data-done="Logo diperbarui" className="btn btn--secondary btn--sm" type="button">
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
                    <path d="m17 8-5-5-5 5M12 3v12" />
                  </svg>
                  <span>Ganti logo</span>
                </button>
              </div>
              <div className="grid grid-2" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-36kw8b">
                    Nama usaha
                  </label>
                  <input className="input" id="f-36kw8b" name="f-36kw8b" type="text" defaultValue="Nurra Label" />
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-etux9r">
                    Alamat toko
                  </label>
                  <div className="input-group">
                    <input className="input" id="f-etux9r" name="f-etux9r" type="text" defaultValue="nurralabel" />
                    <span className="input-group__addon">.prapesan.id</span>
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-zg64im">
                    WhatsApp usaha
                  </label>
                  <div className="input-group">
                    <span className="input-group__addon">+62</span>
                    <input className="input" id="f-zg64im" name="f-zg64im" type="text" defaultValue="812 3456 7890" />
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-lkspoc">
                    Kota
                  </label>
                  <input className="input" id="f-lkspoc" name="f-lkspoc" type="text" defaultValue="Pekanbaru, Riau" />
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-puugep">
                  Deskripsi singkat
                </label>
                <textarea
                  className="textarea"
                  id="f-puugep"
                  name="f-puugep"
                  defaultValue="Gamis & khimar syar'i harian, PO setiap bulan."
                />
              </div>
            </div>
            <div className="card__foot row" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn--primary" type="button" data-loading="Tersimpan">
                <span>Simpan</span>
              </button>
            </div>
          </section>{' '}
          <div id="bayar">
            <section className="card">
              <div className="card__head">
                <div className="stack gap-1">
                  <h3 className="h4">Metode pembayaran</h3>
                </div>
              </div>
              <div className="card__body stack gap-3">
                <div className="row wrap gap-4 card card--flat" style={{ padding: '14px 16px' }}>
                  <span className="icon-box icon-box--accent icon-box--sm">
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
                      <rect width="20" height="14" x="2" y="5" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                  </span>
                  <div className="grow">
                    <div className="semibold">Virtual Account</div>
                    <div className="xs subtle">BCA, BNI, BRI, Mandiri, Permata · Biaya Rp 4.000 / transaksi</div>
                  </div>
                  <label className="switch">
                    <input type="checkbox" role="switch" defaultChecked />
                    <span />
                  </label>
                </div>
                <div className="row wrap gap-4 card card--flat" style={{ padding: '14px 16px' }}>
                  <span className="icon-box icon-box--accent icon-box--sm">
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
                      <rect width="5" height="5" x="3" y="3" rx="1" />
                      <rect width="5" height="5" x="16" y="3" rx="1" />
                      <rect width="5" height="5" x="3" y="16" rx="1" />
                      <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
                    </svg>
                  </span>
                  <div className="grow">
                    <div className="semibold">QRIS</div>
                    <div className="xs subtle">Semua e-wallet &amp; m-banking · Biaya 0,7%</div>
                  </div>
                  <label className="switch">
                    <input type="checkbox" role="switch" defaultChecked />
                    <span />
                  </label>
                </div>
                <div className="row wrap gap-4 card card--flat" style={{ padding: '14px 16px' }}>
                  <span className="icon-box icon-box--accent icon-box--sm">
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
                      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                    </svg>
                  </span>
                  <div className="grow">
                    <div className="semibold">Transfer manual</div>
                    <div className="xs subtle">BCA 123-456-7890 a.n. Rina Aulia · Perlu konfirmasi manual</div>
                  </div>
                  <label className="switch">
                    <input type="checkbox" role="switch" defaultChecked />
                    <span />
                  </label>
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span>Dana VA &amp; QRIS dicairkan ke rekening usaha setiap hari kerja.</span>
                </div>
              </div>
            </section>
          </div>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Aturan DP default</h3>
              </div>
            </div>
            <div className="card__body grid grid-3" style={{ gap: '16px' }}>
              <div className="field">
                <label className="label" htmlFor="f-6xgpvg">
                  Besar DP
                </label>
                <div className="input-group">
                  <input className="input" id="f-6xgpvg" name="f-6xgpvg" type="text" defaultValue="50" />
                  <span className="input-group__addon">%</span>
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-lkp1jj">
                  Batas bayar DP
                </label>
                <div className="input-group">
                  <input className="input" id="f-lkp1jj" name="f-lkp1jj" type="text" defaultValue="24" />
                  <span className="input-group__addon">jam</span>
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="f-9wude7">
                  Pelunasan
                </label>
                <div className="input-group">
                  <input className="input" id="f-9wude7" name="f-9wude7" type="text" defaultValue="3" />
                  <span className="input-group__addon">hari sebelum ready</span>
                </div>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Data demo</h3>
                <span className="xs subtle">Pesanan, level, keranjang, dan perubahan lain tersimpan di browser ini.</span>
              </div>
            </div>
            <div className="card__body row between wrap gap-3">
              <p className="small muted">Kembalikan semua data ke contoh awal sebelum presentasi berikutnya.</p>
              <button className="btn btn--secondary" type="button" data-act="reset-demo">
                <span>Reset data demo</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
