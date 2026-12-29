import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="section">
        <div
          className="container stack gap-5"
          style={{ alignItems: 'center', textAlign: 'center', minHeight: '52vh', justifyContent: 'center' }}
        >
          <img src="/assets/img/3d/empty.webp" alt="" width="600" height="600" style={{ width: 'min(320px, 70vw)' }} />
          <span className="eyebrow">Kode 404</span>
          <h1 className="h1">Halaman ini lagi pre order, belum ready</h1>
          <p className="lead" style={{ maxWidth: '540px' }}>
            Link yang kamu buka mungkin sudah berubah atau sesi PO-nya sudah ditutup.
          </p>
          <div className="row wrap center gap-3">
            <Link className="btn btn--primary" href="/">
              <span>Kembali ke beranda</span>
            </Link>
            <a className="btn btn--secondary" href="#" data-act="wa">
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
              <span>Hubungi kami</span>
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
