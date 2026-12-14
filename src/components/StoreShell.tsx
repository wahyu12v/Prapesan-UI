import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon, { type IconName } from './Icon';

const NAV: [label: string, icon: IconName, href: string, count?: number][] = [
  ['Katalog', 'grid', '/toko'],
  ['Keranjang', 'cart', '/toko/keranjang', 3],
  ['Pesanan', 'package', '/toko/pesanan'],
  ['Tagihan', 'wallet', '/toko/tagihan', 2],
  ['Akun', 'user', '/toko/akun'],
];

type Props = {
  active: string;
  /** Kalau diisi, header menampilkan tombol kembali + judul halaman. */
  back?: string;
  heading?: ReactNode;
  sub?: ReactNode;
  /** Isi kanan header. Tidak diisi = ikon notifikasi; `null` = kosong. */
  right?: ReactNode;
  narrow?: boolean;
  noTabbar?: boolean;
  modals?: ReactNode;
  children: ReactNode;
};

/** Layout portal reseller (mobile-first): header toko, navigasi, dan tabbar bawah. */
export default function StoreShell({ active, back, heading, sub, right, narrow, noTabbar, modals, children }: Props) {
  const cur = (t: string) => (t === active ? ('page' as const) : undefined);
  return (
    <>
      <a className="sr-only" href="#konten">
        Lewati ke konten
      </a>
      <div className="store">
        <header className="store-header">
          <div className="container store-header__inner">
            {back ? (
              <Link href={back} className="icon-btn" aria-label="Kembali">
                <Icon name="chevL" />
              </Link>
            ) : (
              <Link href="/toko" className="row gap-3">
                <span className="avatar avatar--accent" aria-hidden="true">
                  NL
                </span>
                <span className="stack" style={{ lineHeight: 1.2 }}>
                  <span className="semibold">Nurra Label</span>
                  <span className="xs subtle">Harga Reseller · Nisa Collection</span>
                </span>
              </Link>
            )}
            {back && (
              <div className="stack grow" style={{ lineHeight: 1.25 }}>
                <span className="semibold">{heading}</span>
                {sub && <span className="xs subtle">{sub}</span>}
              </div>
            )}
            <nav className="store-nav" aria-label="Navigasi toko">
              {NAV.map(([t, i, h, n]) => (
                <Link key={t} href={h} aria-current={cur(t)}>
                  <Icon name={i} size="sm" />
                  {t}
                  {n ? <span className="count">{n}</span> : null}
                </Link>
              ))}
            </nav>
            <div className="row gap-2" style={{ marginLeft: 'auto' }}>
              {right === undefined ? (
                <Link className="icon-btn" href="/toko/notifikasi" aria-label="Notifikasi">
                  <Icon name="bell" />
                  <span className="icon-btn__dot" />
                </Link>
              ) : (
                right
              )}
            </div>
          </div>
        </header>
        <main id="konten" className={`container store-main ${narrow ? 'store-main--narrow' : ''}`}>
          {children}
        </main>
        {!noTabbar && (
          <nav className="tabbar" aria-label="Navigasi bawah">
            {NAV.map(([t, i, h, n]) => (
              <Link key={t} href={h} aria-current={cur(t)}>
                <Icon name={i} />
                <span>{t}</span>
                {n ? <span className="count">{n}</span> : null}
              </Link>
            ))}
          </nav>
        )}
      </div>
      {modals}
    </>
  );
}
