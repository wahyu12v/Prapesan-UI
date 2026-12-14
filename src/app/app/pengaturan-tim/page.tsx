import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Tim & akses' };

export default function Page() {
  return (
    <AppShell active="Pengaturan" heading={<>Pengaturan</>} sub={<>Atur toko, metode bayar, dan tim kamu.</>}>
      <div className="layout-aside layout-aside--left">
        <nav className="sub-nav" aria-label="Pengaturan">
          <Link href="/app/pengaturan">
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
          <Link href="/app/pengaturan-tim" aria-current="page">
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
                <h3 className="h4">Anggota tim</h3>
                <span className="xs subtle">3 dari 5 kursi paket Usaha terpakai</span>
              </div>
              <button data-act="team-invite" className="btn btn--primary btn--sm" type="button">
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
                <span>Undang anggota</span>
              </button>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Nama</th>
                      <th>Peran</th>
                      <th>Terakhir aktif</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <span className="avatar" aria-hidden="true">
                            RA
                          </span>
                          <div className="cell-user__meta">
                            <span className="semibold">Rina Aulia</span>
                            <span className="xs subtle">rina@nurralabel.id</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="semibold">Owner</span>
                      </td>
                      <td className="muted small">Sekarang</td>
                      <td />
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <span className="avatar" aria-hidden="true">
                            SN
                          </span>
                          <div className="cell-user__meta">
                            <span className="semibold">Sarah Nabila</span>
                            <span className="xs subtle">sarah@nurralabel.id</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="field" style={{ width: '130px' }}>
                          <select className="select" id="f-3cyn65" name="f-3cyn65" defaultValue="Admin">
                            <option>Admin</option>
                            <option>Gudang</option>
                          </select>
                        </div>
                      </td>
                      <td className="muted small">10 menit lalu</td>
                      <td />
                    </tr>
                    <tr>
                      <td>
                        <div className="cell-user">
                          <span className="avatar" aria-hidden="true">
                            DP
                          </span>
                          <div className="cell-user__meta">
                            <span className="semibold">Dimas Pratama</span>
                            <span className="xs subtle">Undangan terkirim</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="field" style={{ width: '130px' }}>
                          <select className="select" id="f-hgh23d" name="f-hgh23d" defaultValue="Gudang">
                            <option>Admin</option>
                            <option>Gudang</option>
                          </select>
                        </div>
                      </td>
                      <td className="muted small">—</td>
                      <td>
                        <span className="badge badge--warning">Menunggu</span>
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
                <h3 className="h4">Hak akses per peran</h3>
              </div>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table table--grid">
                  <thead>
                    <tr>
                      <th>Fitur</th>
                      <th>Owner</th>
                      <th>Admin</th>
                      <th>Gudang</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Lihat omzet &amp; laporan</td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>Ubah produk &amp; harga</td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>Konfirmasi pembayaran</td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>Rekap produksi</td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                    </tr>
                    <tr>
                      <td>Kelola langganan</td>
                      <td>
                        <span className="t-success" aria-label="Boleh">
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
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                      <td>
                        <span className="subtle" aria-label="Tidak">
                          —
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>{' '}
        </div>
      </div>
    </AppShell>
  );
}
