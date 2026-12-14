import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import Icon, { type IconName } from './Icon';
import Logo from './Logo';

type NavItem = [label: string, icon: IconName, href: string, count?: number];
const NAV: [group: string, items: NavItem[]][] = [
  ['', [['Beranda', 'home', '/app'], ['Sesi PO', 'calendar', '/app/sesi-po'], ['Pesanan', 'cart', '/app/pesanan', 12], ['Tagihan', 'wallet', '/app/tagihan', 5]]],
  ['KATALOG', [['Produk', 'package', '/app/produk'], ['Level harga', 'tag', '/app/level-harga'], ['Mitra', 'users', '/app/mitra']]],
  ['ANALITIK', [['Rekap produksi', 'layers', '/app/rekap'], ['Laporan', 'chart', '/app/laporan']]],
];

const NOTIF: [IconName, string, string, string, string, boolean, string][] = [
  ['wallet', 'success', 'DP Rp 1.061.000 diterima', 'Nisa Collection · VA BCA', '2 mnt', true, '/app/tagihan'],
  ['eye', 'info', 'Bukti transfer perlu dicek', 'Toko Zahwa · Rp 12.150.000', '14 mnt', true, '/app/pesanan-detail'],
  ['cart', '', '3 pesanan baru', 'PO Lebaran · Batch 2', '1 jam', true, '/app/pesanan'],
  ['user', 'warning', 'Laila Store ingin bergabung', 'Mendaftar sebagai Reseller', '3 jam', false, '/app/mitra'],
];

const cur = (on: boolean) => (on ? ('page' as const) : undefined);

function NotifPanel() {
  return (
    <details className="dropdown">
      <summary className="icon-btn" aria-label="Notifikasi, 3 belum dibaca">
        <Icon name="bell" />
        <span className="icon-btn__dot" />
      </summary>
      <div className="dropdown__menu dropdown__menu--wide">
        <div className="row between" style={{ padding: '14px 16px' }}>
          <span className="h4">Notifikasi</span>
          <a className="xs semibold" href="#" data-act="notif-read">
            Tandai semua dibaca
          </a>
        </div>
        {NOTIF.map(([i, tone, a, b, w, unread, href]) => (
          <Link key={a} href={href} className={`notif ${unread ? 'is-unread' : ''}`}>
            <span className={`icon-box ${tone ? `icon-box--${tone}` : ''} icon-box--sm icon-box--round`}>
              <Icon name={i} size="sm" />
            </span>
            <div className="grow">
              <div className="small semibold">{a}</div>
              <div className="xs subtle">{b}</div>
            </div>
            <div className="stack end gap-2">
              <span className="xs subtle">{w}</span>
              {unread && <span className="notif__dot" />}
            </div>
          </Link>
        ))}
        <a className="row center small semibold" style={{ padding: 12, borderTop: '1px solid var(--border)' }} href="#" data-act="notif-all">
          Lihat semua notifikasi
        </a>
      </div>
    </details>
  );
}

function CommandPalette() {
  const item = (href: string, icon: IconName, label: string, sub?: string) => (
    <Link key={label} className="cmdk__item" href={href}>
      <Icon name={icon} size="sm" />
      <span className="grow">{label}</span>
      {sub && <span className="xs subtle">{sub}</span>}
    </Link>
  );
  return (
    <dialog id="cmdk" className="modal cmdk" aria-label="Pencarian cepat">
      <div className="cmdk__input">
        <Icon name="search" />
        <input type="text" placeholder="Cari mitra, pesanan, atau aksi…" data-autofocus="" aria-label="Kata kunci" />
        <span className="kbd">Esc</span>
      </div>
      <div style={{ paddingBottom: 8, maxHeight: '60vh', overflow: 'auto' }}>
        <div className="cmdk__group">MITRA</div>
        {item('/app/mitra-detail', 'user', 'Nisa Collection', 'Reseller · Bandung')}
        {item('/app/mitra-detail', 'user', 'Toko Zahwa', 'Distributor · Medan')}
        {item('/app/mitra-detail', 'user', 'Annisa Hijab', 'Agen · Pekanbaru')}
        <div className="cmdk__group">PESANAN</div>
        {item('/app/pesanan-detail', 'cart', 'PO-2B-0253 · Nisa Collection', 'Rp 2.122.000')}
        {item('/app/pesanan-detail', 'cart', 'PO-2B-0246 · Toko Zahwa', 'Rp 24.300.000')}
        <div className="cmdk__group">AKSI CEPAT</div>
        {item('/app/sesi-po-baru', 'plus', 'Buat sesi PO baru')}
        {item('/app/produk-form', 'package', 'Tambah produk')}
        {item('/app/rekap', 'layers', 'Lihat rekap produksi')}
      </div>
      <div className="row gap-4 xs subtle" style={{ padding: '10px 20px', borderTop: '1px solid var(--border)' }}>
        <span>↑↓ pilih</span>
        <span>↵ buka</span>
        <span>Esc tutup</span>
      </div>
    </dialog>
  );
}

type Props = {
  active: string;
  heading: ReactNode;
  sub?: ReactNode;
  crumbs?: ReactNode;
  headBadge?: ReactNode;
  actions?: ReactNode;
  modals?: ReactNode;
  children: ReactNode;
};

/** Layout dashboard owner: sidebar, topbar, judul halaman, command palette (Ctrl+K). */
export default function AppShell({ active, heading, sub, crumbs, headBadge, actions, modals, children }: Props) {
  return (
    <>
      <a className="sr-only" href="#konten">
        Lewati ke konten
      </a>
      <div className="app">
        <aside className="sidebar" aria-label="Navigasi dashboard">
          <div className="sidebar__brand">
            <Logo />
          </div>
          <div className="sidebar__store">
            <span className="avatar avatar--accent" aria-hidden="true">
              NL
            </span>
            <div className="grow">
              <div className="small strong truncate">Nurra Label</div>
              <div className="xs subtle">Paket Usaha · uji coba 9 hari</div>
            </div>
            <Icon name="chevD" size="sm" />
          </div>
          <nav className="stack gap-1">
            {NAV.map(([g, items]) => (
              <Fragment key={g || 'utama'}>
                {g && <div className="sidebar__label">{g}</div>}
                {items.map(([t, i, h, n]) => (
                  <Link key={t} className="nav-item" href={h} aria-current={cur(t === active)}>
                    <Icon name={i} />
                    <span>{t}</span>
                    {n ? <span className="count">{n}</span> : null}
                  </Link>
                ))}
              </Fragment>
            ))}
          </nav>
          <div className="sidebar__foot">
            <Link className="nav-item" href="/app/pengaturan" aria-current={cur(active === 'Pengaturan')}>
              <Icon name="settings" />
              <span>Pengaturan</span>
            </Link>
            <Link className="nav-item" href="/app/langganan" aria-current={cur(active === 'Langganan')}>
              <Icon name="card" />
              <span>Langganan</span>
            </Link>
            <div className="sidebar__credit">
              Dibangun oleh <b>selesaiin.web.id</b>
            </div>
          </div>
        </aside>
        <div className="sidebar-backdrop" />
        <div className="main">
          <header className="topbar">
            <button className="icon-btn show-mobile" data-sidebar-toggle="" aria-label="Buka navigasi" style={{ display: 'none' }}>
              <Icon name="menu" />
            </button>
            <button className="search hide-mobile" data-open="cmdk" aria-label="Buka pencarian">
              <Icon name="search" size="sm" />
              <span className="grow" style={{ textAlign: 'left' }}>
                Cari pesanan, produk, mitra…
              </span>
              <span className="kbd">Ctrl K</span>
            </button>
            <div className="topbar__actions">
              <Link href="/toko" className="btn btn--secondary btn--sm hide-mobile">
                <Icon name="globe" size="sm" />
                <span>Lihat toko</span>
              </Link>
              <button className="icon-btn show-mobile" data-open="cmdk" aria-label="Cari" style={{ display: 'none' }}>
                <Icon name="search" />
              </button>
              <NotifPanel />
              <details className="dropdown">
                <summary className="user-btn" aria-label="Menu akun">
                  <span className="avatar" aria-hidden="true">
                    RA
                  </span>
                  <span className="stack hide-mobile" style={{ lineHeight: 1.2 }}>
                    <span className="small semibold">Rina Aulia</span>
                    <span className="xs subtle">Owner</span>
                  </span>
                </summary>
                <div className="dropdown__menu">
                  <Link className="dropdown__item" href="/app/pengaturan">
                    <Icon name="user" size="sm" />
                    Profil
                  </Link>
                  <Link className="dropdown__item" href="/app/pengaturan-tim">
                    <Icon name="users" size="sm" />
                    Tim &amp; akses
                  </Link>
                  <Link className="dropdown__item" href="/bantuan">
                    <Icon name="chat" size="sm" />
                    Bantuan
                  </Link>
                  <hr className="divider" style={{ margin: '6px 0' }} />
                  <Link className="dropdown__item dropdown__item--danger" href="/masuk">
                    <Icon name="logout" size="sm" />
                    Keluar
                  </Link>
                </div>
              </details>
            </div>
          </header>
          <main id="konten" className="content">
            <div className="page-head">
              <div className="page-head__title">
                {crumbs && (
                  <nav className="crumbs" aria-label="Breadcrumb">
                    {crumbs}
                  </nav>
                )}
                <div className="row gap-3 wrap">
                  <h1 className="h2">{heading}</h1>
                  {headBadge}
                </div>
                {sub && <p className="muted small">{sub}</p>}
              </div>
              {actions && <div className="page-head__actions">{actions}</div>}
            </div>
            {children}
          </main>
        </div>
      </div>
      {modals}
      <CommandPalette />
    </>
  );
}
