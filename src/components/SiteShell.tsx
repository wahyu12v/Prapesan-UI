import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';
import Logo from './Logo';

const NAV = [
  ['Fitur', '/fitur'],
  ['Untuk siapa', '/#untuk-siapa'],
  ['Harga', '/harga'],
  ['Demo', '/demo'],
  ['FAQ', '/#faq'],
] as const;

/** Layout website publik: header, menu HP, dan footer. */
export default function SiteShell({ active, children }: { active?: string; children: ReactNode }) {
  return (
    <>
      <a className="sr-only" href="#konten">
        Lewati ke konten
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <Logo />
          <nav className="site-nav" aria-label="Utama">
            {NAV.map(([t, h]) => (
              <Link key={t} href={h} aria-current={t === active ? 'page' : undefined}>
                {t}
              </Link>
            ))}
          </nav>
          <div className="site-header__actions">
            <Link href="/masuk" className="btn btn--secondary btn--sm">
              <span>Masuk</span>
            </Link>
            <Link href="/daftar" className="btn btn--primary btn--sm">
              <span>Coba gratis 14 hari</span>
            </Link>
          </div>
          <button
            className="icon-btn menu-toggle"
            data-menu-toggle=""
            aria-expanded="false"
            aria-controls="mobile-menu"
            aria-label="Buka menu"
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Menu mobile">
        {NAV.map(([t, h]) => (
          <Link key={t} className="mobile-menu__link" href={h}>
            {t}
            <Icon name="chevR" />
          </Link>
        ))}
        <div className="stack gap-3 mt-4">
          <Link href="/daftar" className="btn btn--primary btn--block">
            <span>Coba gratis 14 hari</span>
          </Link>
          <Link href="/masuk" className="btn btn--secondary btn--block">
            <span>Masuk</span>
          </Link>
        </div>
      </nav>
      <main id="konten">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div className="stack gap-4">
              <Logo light />
              <p className="small" style={{ maxWidth: 320 }}>
                Sistem pre order untuk UMKM Indonesia: pesanan, tagihan, dan rekap produksi dalam satu tempat.
              </p>
              <a className="row gap-2 small" href="#" data-act="wa">
                <Icon name="chat" size="sm" />
                Konsultasi via WhatsApp
              </a>
            </div>
            <div>
              <h4>Produk</h4>
              <ul>
                <li><Link href="/fitur">Fitur</Link></li>
                <li><Link href="/harga">Harga</Link></li>
                <li><Link href="/demo">Demo</Link></li>
                <li><Link href="/styleguide">Design system</Link></li>
              </ul>
            </div>
            <div>
              <h4>Untuk</h4>
              <ul>
                <li><Link href="/#untuk-siapa">Fashion &amp; hijab</Link></li>
                <li><Link href="/#untuk-siapa">Kuliner &amp; hampers</Link></li>
                <li><Link href="/#untuk-siapa">Skincare lokal</Link></li>
                <li><Link href="/#untuk-siapa">Kerajinan</Link></li>
              </ul>
            </div>
            <div>
              <h4>Bantuan</h4>
              <ul>
                <li><Link href="/bantuan">Pusat bantuan</Link></li>
                <li><Link href="/privasi">Kebijakan privasi</Link></li>
                <li><Link href="/syarat">Syarat layanan</Link></li>
                <li><Link href="/sitemap">Peta halaman</Link></li>
              </ul>
            </div>
          </div>
          <div className="site-footer__bottom">
            <span>© 2027 Prapesan. Hak cipta dilindungi.</span>
            <span>
              Dibangun oleh <b>selesaiin.web.id</b>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
