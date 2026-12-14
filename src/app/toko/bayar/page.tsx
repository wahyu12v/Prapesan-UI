import StoreShell from '@/components/StoreShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Bayar DP' };

export default function Page() {
  return (
    <StoreShell
      active="Tagihan"
      back="/toko/checkout"
      heading={<>Bayar DP</>}
      sub={<>INV-0412 · PO-2B-0254</>}
      narrow
      noTabbar
    >
      {' '}
      <section className="card card--raised">
        <div className="card__body stack gap-3" style={{ alignItems: 'center', textAlign: 'center', padding: '28px' }}>
          <span className="small muted">Total DP 50%</span>
          <span className="display num" style={{ fontSize: '40px' }}>
            Rp 1.915.000
          </span>
          <button className="small semibold row gap-1" data-copy="1915000">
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
            Salin nominal
          </button>
          <div className="row gap-2 small" style={{ color: 'var(--warning)' }}>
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
            Bayar dalam{' '}
            <div className="countdown countdown--sm" data-countdown="86340" role="timer" aria-label="Sisa waktu bayar">
              <span data-h="">96</span>:<span data-m="">00</span>:<span data-s="">00</span>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="card">
        <div className="tabs" role="tablist" data-tabs="">
          <button className="tab" role="tab" id="pay-t0" aria-controls="pay-p0" aria-selected="true">
            Virtual Account
          </button>
          <button className="tab" role="tab" id="pay-t1" aria-controls="pay-p1" aria-selected="false" tabIndex={-1}>
            QRIS
          </button>
        </div>
        <div className="card__body">
          {' '}
          <div className="stack gap-4" id="pay-p0" role="tabpanel">
            <div className="field">
              <select className="select" id="f-vgy9to" name="f-vgy9to">
                <option>BCA Virtual Account</option>
                <option>BNI Virtual Account</option>
                <option>BRI Virtual Account</option>
                <option>Mandiri Virtual Account</option>
              </select>
            </div>
            <div className="stack gap-1">
              <span className="xs subtle">Nomor Virtual Account</span>
              <div className="row between gap-3">
                <span className="h2 mono">8808 0857 1234 9988</span>
                <button className="btn btn--secondary btn--sm" type="button" data-copy="8808085712349988">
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
            <details className="faq" style={{ gap: '0' }}>
              <summary>
                Cara bayar lewat m-BCA{' '}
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
              <ol className="small muted" style={{ padding: '0 20px 16px 36px', display: 'grid', gap: '6px' }}>
                <li>Buka m-BCA, pilih m-Transfer → BCA Virtual Account.</li>
                <li>Masukkan nomor VA di atas.</li>
                <li>
                  Periksa nama <b>Nurra Label</b> dan nominal, lalu masukkan PIN.
                </li>
              </ol>
            </details>
          </div>{' '}
          <div className="stack gap-4" id="pay-p1" role="tabpanel" hidden style={{ alignItems: 'center' }}>
            <svg className="qr" viewBox="0 0 29 29" role="img" aria-label="Kode QRIS pembayaran">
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
            <span className="small muted t-center">Scan dengan aplikasi e-wallet atau m-banking apa pun.</span>
            <button data-act="download-qr" className="btn btn--secondary btn--sm" type="button">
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
              <span>Unduh QR</span>
            </button>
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
        <span>Status lunas terdeteksi otomatis. Tidak perlu kirim bukti transfer.</span>
      </div>{' '}
      <button
        className="btn btn--primary btn--lg btn--block"
        type="button"
        data-loading="Pembayaran diterima"
        data-href="/toko/sukses"
      >
        <span>Saya sudah bayar</span>
      </button>
    </StoreShell>
  );
}
