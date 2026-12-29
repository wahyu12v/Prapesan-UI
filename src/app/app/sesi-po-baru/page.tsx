import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Buat sesi PO' };

export default function Page() {
  return (
    <AppShell
      active="Sesi PO"
      heading={<>Buat sesi PO</>}
      sub={<>Atur jadwal, produk, kuota, dan skema bayar. Bisa disimpan sebagai draf.</>}
      crumbs={
        <>
          <Link href="/app/sesi-po">Sesi PO</Link>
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
          <span aria-current="page">Buat baru</span>
        </>
      }
      actions={
        <>
          <button className="btn btn--secondary" type="button" data-toast={'{"title":"Draf disimpan","tone":"light"}'}>
            <span>Simpan draf</span>
          </button>
          <button className="btn btn--primary" type="button" data-loading="Terjadwal" data-href="/app/sesi-po">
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
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>Jadwalkan PO</span>
          </button>
        </>
      }
    >
      {' '}
      <div className="layout-aside">
        <form className="stack gap-6" data-demo="" noValidate>
          {' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">1. Info sesi</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <div className="grid grid-2" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-8ngbzu">
                    Nama sesi
                  </label>
                  <input
                    className="input"
                    id="f-8ngbzu"
                    name="f-8ngbzu"
                    type="text"
                    defaultValue="Koleksi Syawal"
                    required
                  />
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-biu4gu">
                    Kode link
                  </label>
                  <div className="input-group">
                    <span className="input-group__addon">/po/</span>
                    <input className="input" id="f-biu4gu" name="f-biu4gu" type="text" defaultValue="syawal" />
                  </div>
                </div>
              </div>
              <div className="grid grid-3" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-0t911e">
                    Buka
                  </label>
                  <input
                    className="input"
                    id="f-0t911e"
                    name="f-0t911e"
                    type="datetime-local"
                    defaultValue="2027-04-01T08:00"
                  />
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-hlj3vr">
                    Tutup otomatis
                  </label>
                  <input
                    className="input"
                    id="f-hlj3vr"
                    name="f-hlj3vr"
                    type="datetime-local"
                    defaultValue="2027-04-10T23:59"
                  />
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-91rvfr">
                    Estimasi ready
                  </label>
                  <input className="input" id="f-91rvfr" name="f-91rvfr" type="date" defaultValue="2027-04-30" />
                </div>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">2. Produk &amp; kuota</h3>
              </div>
              <button data-act="session-pick" className="btn btn--secondary btn--sm" type="button">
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
                <span>Pilih produk</span>
              </button>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th style={{ width: '150px' }}>Kuota</th>
                      <th>Level yang bisa pesan</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/set-zahwa.webp"
                            alt="Set Zahwa"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <div className="cell-user__meta">
                            <span className="semibold">Set Zahwa</span>
                            <span className="xs subtle">3 warna × 3 ukuran</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            className="input num"
                            style={{ height: '36px' }}
                            defaultValue="250"
                            aria-label="Kuota Set Zahwa"
                          />
                          <span className="input-group__addon">pcs</span>
                        </div>
                      </td>
                      <td>
                        <div className="chips" data-chip-group="multi">
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Agen
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Reseller
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Member
                          </button>
                        </div>
                      </td>
                      <td>
                        <button data-act="remove" data-done="Produk dilepas dari sesi"
                          className="icon-btn"
                          style={{ width: '34px', height: '34px' }}
                          aria-label="Hapus Set Zahwa"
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/gamis-kaila.webp"
                            alt="Gamis Kaila Linen"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <div className="cell-user__meta">
                            <span className="semibold">Gamis Kaila Linen</span>
                            <span className="xs subtle">4 warna × 4 ukuran</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            className="input num"
                            style={{ height: '36px' }}
                            defaultValue="200"
                            aria-label="Kuota Gamis Kaila Linen"
                          />
                          <span className="input-group__addon">pcs</span>
                        </div>
                      </td>
                      <td>
                        <div className="chips" data-chip-group="multi">
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Agen
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Reseller
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Member
                          </button>
                        </div>
                      </td>
                      <td>
                        <button data-act="remove" data-done="Produk dilepas dari sesi"
                          className="icon-btn"
                          style={{ width: '34px', height: '34px' }}
                          aria-label="Hapus Gamis Kaila Linen"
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <img
                            className="thumb"
                            src="/assets/img/produk/khimar-aisyah.webp"
                            alt="Khimar Aisyah Jersey"
                            loading="lazy"
                            width="400"
                            height="400"
                          />
                          <div className="cell-user__meta">
                            <span className="semibold">Khimar Aisyah Jersey</span>
                            <span className="xs subtle">6 warna</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            className="input num"
                            style={{ height: '36px' }}
                            defaultValue="300"
                            aria-label="Kuota Khimar Aisyah Jersey"
                          />
                          <span className="input-group__addon">pcs</span>
                        </div>
                      </td>
                      <td>
                        <div className="chips" data-chip-group="multi">
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Agen
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Reseller
                          </button>
                          <button
                            className="chip is-active"
                            type="button"
                            style={{ height: '30px' }}
                            aria-pressed="true"
                          >
                            Member
                          </button>
                        </div>
                      </td>
                      <td>
                        <button data-act="remove" data-done="Produk dilepas dari sesi"
                          className="icon-btn"
                          style={{ width: '34px', height: '34px' }}
                          aria-label="Hapus Khimar Aisyah Jersey"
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
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">3. Skema pembayaran</h3>
              </div>
            </div>
            <div className="card__body stack gap-4">
              <div className="grid grid-3" style={{ gap: '12px' }}>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="skema" defaultChecked />
                  <span className="semibold">DP + pelunasan</span>
                  <span className="xs muted">DP 50% saat checkout, sisanya H-3 ready</span>
                </label>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="skema" />
                  <span className="semibold">Bayar penuh</span>
                  <span className="xs muted">Lunas saat checkout</span>
                </label>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="skema" />
                  <span className="semibold">Cicilan 3×</span>
                  <span className="xs muted">DP 40%, 2× cicilan 30%</span>
                </label>
              </div>
              <div className="grid grid-3" style={{ gap: '16px' }}>
                <div className="field">
                  <label className="label" htmlFor="f-8csnvx">
                    Besar DP
                  </label>
                  <div className="input-group">
                    <input className="input" id="f-8csnvx" name="f-8csnvx" type="text" defaultValue="50" />
                    <span className="input-group__addon">%</span>
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-vxsrt9">
                    Batas bayar DP
                  </label>
                  <div className="input-group">
                    <input className="input" id="f-vxsrt9" name="f-vxsrt9" type="text" defaultValue="24" />
                    <span className="input-group__addon">jam</span>
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="f-awn01r">
                    Pelunasan
                  </label>
                  <div className="input-group">
                    <input className="input" id="f-awn01r" name="f-awn01r" type="text" defaultValue="3" />
                    <span className="input-group__addon">hari sebelum ready</span>
                  </div>
                </div>
              </div>
              <label className="switch">
                <input type="checkbox" role="switch" defaultChecked />
                <span>Batalkan otomatis pesanan yang belum bayar DP</span>
              </label>
            </div>
          </section>{' '}
        </form>{' '}
        <div className="stack gap-4" style={{ position: 'sticky', top: '88px' }}>
          <section className="card card--raised">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Ringkasan</h3>
              </div>
            </div>
            <div className="card__body stack gap-3">
              <div className="kv">
                <span>Periode</span>
                <span>1 – 10 Apr (10 hari)</span>
              </div>
              <div className="kv">
                <span>Produk</span>
                <span>3 produk · 750 pcs</span>
              </div>
              <div data-owner-only="" className="kv">
                <span>Estimasi omzet</span>
                <span>Rp 168 – 210 jt</span>
              </div>
              <div className="kv">
                <span>Notifikasi</span>
                <span>WA ke 65 mitra</span>
              </div>
              <hr className="divider" />
              <span className="small semibold">Pratinjau link</span>
              <div
                className="row gap-2 card card--flat"
                style={{ padding: '10px 12px', background: 'var(--surface-2)' }}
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
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span className="small truncate">nurralabel.prapesan.id/po/syawal</span>
              </div>
            </div>
          </section>{' '}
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
            <span>PO dibuka otomatis sesuai jadwal. Kamu bisa menutupnya lebih awal kapan saja.</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
