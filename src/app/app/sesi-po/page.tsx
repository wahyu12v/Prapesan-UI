import Link from 'next/link';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sesi PO' };

export default function Page() {
  return (
    <AppShell
      active="Sesi PO"
      heading={<>Sesi PO</>}
      sub={<>Atur jadwal buka-tutup, kuota, dan skema pembayaran setiap gelombang PO.</>}
      actions={
        <>
          <Link className="btn btn--primary" href="/app/sesi-po-baru">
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
            <span>Buat sesi PO</span>
          </Link>
        </>
      }
    >
      {' '}
      <div className="tabs" role="tablist" data-tabs="">
        <button className="tab" role="tab" id="sesi-t0" aria-controls="sesi-p0" aria-selected="true">
          Semua <span className="count">5</span>
        </button>
        <button className="tab" role="tab" id="sesi-t1" aria-controls="sesi-p1" aria-selected="false" tabIndex={-1}>
          Dibuka <span className="count">2</span>
        </button>
        <button className="tab" role="tab" id="sesi-t2" aria-controls="sesi-p2" aria-selected="false" tabIndex={-1}>
          Dijadwalkan <span className="count">1</span>
        </button>
        <button className="tab" role="tab" id="sesi-t3" aria-controls="sesi-p3" aria-selected="false" tabIndex={-1}>
          Draf <span className="count">1</span>
        </button>
        <button className="tab" role="tab" id="sesi-t4" aria-controls="sesi-p4" aria-selected="false" tabIndex={-1}>
          Ditutup <span className="count">1</span>
        </button>
      </div>{' '}
      <div className="grid grid-3" id="sesi-p0" role="tabpanel">
        <Link
          className="card card--pad stack gap-4 hover-lift"
          href="/app/sesi-po-detail"
          style={{ transition: 'box-shadow var(--t-base)' }}
        >
          <div className="row between">
            <span className="badge badge--success">Dibuka</span>
            <span className="xs subtle row gap-1">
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
              1 – 12 Mar
            </span>
          </div>
          <div>
            <h2 className="h3">PO Lebaran · Batch 2</h2>
            <p className="xs subtle mono">/po/lebaran-2</p>
          </div>
          <div className="stack gap-2">
            <div className="progress" role="progressbar" aria-valuenow={83} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress__bar" style={{ width: '83.2%' }} />
            </div>
            <div className="row between xs muted">
              <span className="num">832 / 1.000 pcs</span>
              <span className="num">83%</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="row between">
            <div data-owner-only="">
              <div className="xs subtle">Omzet</div>
              <div className="semibold num">Rp 157,9 jt</div>
            </div>
            <div className="t-right">
              <div className="xs subtle">Mitra</div>
              <div className="semibold num">63</div>
            </div>
          </div>
        </Link>
        <Link
          className="card card--pad stack gap-4 hover-lift"
          href="/app/sesi-po-detail"
          style={{ transition: 'box-shadow var(--t-base)' }}
        >
          <div className="row between">
            <span className="badge badge--success">Dibuka</span>
            <span className="xs subtle row gap-1">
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
              1 – 20 Mar
            </span>
          </div>
          <div>
            <h2 className="h3">Hijab Voal Restock</h2>
            <p className="xs subtle mono">/po/voal-restock</p>
          </div>
          <div className="stack gap-2">
            <div className="progress" role="progressbar" aria-valuenow={24} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress__bar" style={{ width: '24%' }} />
            </div>
            <div className="row between xs muted">
              <span className="num">96 / 400 pcs</span>
              <span className="num">24%</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="row between">
            <div data-owner-only="">
              <div className="xs subtle">Omzet</div>
              <div className="semibold num">Rp 3,7 jt</div>
            </div>
            <div className="t-right">
              <div className="xs subtle">Mitra</div>
              <div className="semibold num">18</div>
            </div>
          </div>
        </Link>
        <Link
          className="card card--pad stack gap-4 hover-lift"
          href="/app/sesi-po-detail"
          style={{ transition: 'box-shadow var(--t-base)' }}
        >
          <div className="row between">
            <span className="badge badge--info">Dijadwalkan</span>
            <span className="xs subtle row gap-1">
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
              15 – 25 Mar
            </span>
          </div>
          <div>
            <h2 className="h3">Hampers Lebaran</h2>
            <p className="xs subtle mono">/po/hampers</p>
          </div>
          <div className="stack gap-2">
            <div className="progress" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress__bar" style={{ width: '0%' }} />
            </div>
            <div className="row between xs muted">
              <span className="num">0 / 200 pcs</span>
              <span className="num">0%</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="row between">
            <div data-owner-only="">
              <div className="xs subtle">Omzet</div>
              <div className="semibold num">—</div>
            </div>
            <div className="t-right">
              <div className="xs subtle">Mitra</div>
              <div className="semibold num">—</div>
            </div>
          </div>
        </Link>
        <Link
          className="card card--pad stack gap-4 hover-lift"
          href="/app/sesi-po-detail"
          style={{ transition: 'box-shadow var(--t-base)' }}
        >
          <div className="row between">
            <span className="badge">Draf</span>
            <span className="xs subtle row gap-1">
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
              1 – 10 Apr
            </span>
          </div>
          <div>
            <h2 className="h3">Koleksi Syawal</h2>
            <p className="xs subtle mono">/po/syawal</p>
          </div>
          <div className="stack gap-2">
            <div className="progress" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress__bar" style={{ width: '0%' }} />
            </div>
            <div className="row between xs muted">
              <span className="num">0 / 750 pcs</span>
              <span className="num">0%</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="row between">
            <div data-owner-only="">
              <div className="xs subtle">Omzet</div>
              <div className="semibold num">—</div>
            </div>
            <div className="t-right">
              <div className="xs subtle">Mitra</div>
              <div className="semibold num">—</div>
            </div>
          </div>
        </Link>
        <Link
          className="card card--pad stack gap-4 hover-lift"
          href="/app/sesi-po-detail"
          style={{ transition: 'box-shadow var(--t-base)' }}
        >
          <div className="row between">
            <span className="badge">Ditutup</span>
            <span className="xs subtle row gap-1">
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
              1 – 14 Feb
            </span>
          </div>
          <div>
            <h2 className="h3">PO Lebaran · Batch 1</h2>
            <p className="xs subtle mono">/po/lebaran-1</p>
          </div>
          <div className="stack gap-2">
            <div
              className="progress progress--success"
              role="progressbar"
              aria-valuenow={98}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress__bar" style={{ width: '98%' }} />
            </div>
            <div className="row between xs muted">
              <span className="num">980 / 1.000 pcs</span>
              <span className="num">98%</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="row between">
            <div data-owner-only="">
              <div className="xs subtle">Omzet</div>
              <div className="semibold num">Rp 184,6 jt</div>
            </div>
            <div className="t-right">
              <div className="xs subtle">Mitra</div>
              <div className="semibold num">58</div>
            </div>
          </div>
        </Link>{' '}
        <Link
          className="card card--flat empty"
          href="/app/sesi-po-baru"
          style={{ borderStyle: 'dashed', background: 'transparent' }}
        >
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
          </span>
          <span className="semibold">Buat sesi PO baru</span>
          <span className="small muted">Jadwal, produk &amp; kuota, skema bayar</span>
        </Link>
      </div>{' '}
      <div id="sesi-p1" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
          </span>
          <p>Filter ini menampilkan sesi sesuai status. Di aplikasi nyata, data diambil dari API.</p>
        </div>
      </div>
      <div id="sesi-p2" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
          </span>
          <p>Filter ini menampilkan sesi sesuai status. Di aplikasi nyata, data diambil dari API.</p>
        </div>
      </div>
      <div id="sesi-p3" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
          </span>
          <p>Filter ini menampilkan sesi sesuai status. Di aplikasi nyata, data diambil dari API.</p>
        </div>
      </div>
      <div id="sesi-p4" role="tabpanel" hidden>
        <div className="card empty">
          <span className="icon-box icon-box--accent icon-box--lg icon-box--round">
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
          </span>
          <p>Filter ini menampilkan sesi sesuai status. Di aplikasi nyata, data diambil dari API.</p>
        </div>
      </div>
    </AppShell>
  );
}
