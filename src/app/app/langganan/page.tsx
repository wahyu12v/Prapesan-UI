import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Langganan' };

export default function Page() {
  return (
    <AppShell active="Langganan" heading={<>Langganan</>} sub={<>Paket, pemakaian bulan ini, dan tagihan Prapesan.</>}>
      {' '}
      <div className="layout-aside">
        <div className="stack gap-6">
          <section className="card card--dark on-dark">
            <div className="card__body stack gap-5" style={{ padding: '28px' }}>
              <div className="row between wrap gap-3">
                <div>
                  <span className="eyebrow" style={{ color: 'var(--accent)' }}>
                    Paket aktif
                  </span>
                  <h2 className="h1">Usaha</h2>
                </div>
                <span className="badge badge--gold">Uji coba · 9 hari lagi</span>
              </div>
              <div className="grid grid-3" style={{ gap: '16px' }}>
                <div>
                  <div className="xs subtle">Biaya tetap</div>
                  <div className="h3 num">Rp 249.000</div>
                </div>
                <div>
                  <div className="xs subtle">Omzet bulan ini</div>
                  <div className="h3 num">Rp 184,2 jt</div>
                </div>
                <div>
                  <div className="xs subtle">Estimasi tagihan</div>
                  <div className="h3 num">Rp 749.000</div>
                </div>
              </div>
              <div className="stack gap-2">
                <div
                  className="progress progress--gold"
                  role="progressbar"
                  aria-valuenow={100}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Pemakaian batas atas"
                >
                  <div className="progress__bar" style={{ width: '100%' }} />
                </div>
                <span className="xs subtle">
                  249.000 + 0,3% × Rp 184,2 jt = Rp 801.600 → kena batas atas Rp 749.000
                </span>
              </div>
              <div className="row wrap gap-3">
                <button data-act="plan-activate" className="btn btn--primary" type="button">
                  <span>Aktifkan paket Usaha</span>
                </button>
                <Link className="btn btn--secondary" href="/harga">
                  <span>Bandingkan paket</span>
                </Link>
              </div>
            </div>
          </section>{' '}
          <section className="card">
            <div className="card__head">
              <div className="stack gap-1">
                <h3 className="h4">Riwayat tagihan</h3>
              </div>
            </div>
            <div className="card__body" style={{ padding: '12px 0 0' }}>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Periode</th>
                      <th className="t-right">Nominal</th>
                      <th>Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Maret 2027</td>
                      <td className="t-right num">Rp 0</td>
                      <td>
                        <span className="badge badge--gold">Uji coba</span>
                      </td>
                      <td />
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>{' '}
        <section className="card">
          <div className="card__head">
            <div className="stack gap-1">
              <h3 className="h4">Metode bayar langganan</h3>
            </div>
          </div>
          <div className="card__body stack gap-3">
            <p className="small muted">
              Belum ada metode tersimpan. Tagihan dikirim via email &amp; WhatsApp setiap tanggal 1.
            </p>
            <button data-act="pay-method" className="btn btn--secondary btn--block" type="button">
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
              <span>Tambah metode</span>
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
