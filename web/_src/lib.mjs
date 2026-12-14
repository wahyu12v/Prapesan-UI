// Komponen & layout bersama. Setiap fungsi = satu komponen.
// Saat porting: fungsi -> komponen React (Next.js) atau Blade component (Laravel).
import { readFileSync } from 'node:fs';
const P = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url), 'utf8'));

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
export const cls = (...a) => a.filter(Boolean).join(' ');

/** <Icon name size /> — ikon Lucide (lisensi ISC). Next.js: lucide-react · Laravel: blade-lucide-icons */
export const ic = (n, size = '', extra = '') => {
  if (!P[n]) throw new Error('Ikon tidak ada: ' + n);
  return `<svg class="${cls('ic', size && 'ic-' + size, extra)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
};

export const logoMark = (dark = false) => `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="${dark ? '#F7F3EA' : '#14213D'}"/><path d="M11 25V9h6.2a5 5 0 0 1 0 10H11" fill="none" stroke="${dark ? '#14213D' : '#F7F3EA'}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22.5" cy="23.5" r="3.4" fill="#F2B705"/></svg>`;
export const logo = (r, light = false, href = 'index.html') => `<a href="${r}${href}" class="logo ${light ? 'logo--light' : ''}" aria-label="Prapesan, ke beranda">${logoMark(light)}<span>prapesan</span></a>`;

/** <Button variant size icon iconRight href /> */
export const btn = (label, variant = 'primary', o = {}) => {
  const c = cls('btn', 'btn--' + variant, o.size && 'btn--' + o.size, o.block && 'btn--block', o.class);
  const inner = `${o.icon ? ic(o.icon, 'sm') : ''}${label ? `<span>${label}</span>` : ''}${o.iconR ? ic(o.iconR, 'sm') : ''}`;
  const attrs = o.attrs || '';
  return o.href ? `<a href="${o.href}" class="${c}" ${attrs}>${inner}</a>` : `<button type="${o.type || 'button'}" class="${c}" ${attrs}>${inner}</button>`;
};
export const badge = (t, tone = '', plain = false) => `<span class="${cls('badge', tone && 'badge--' + tone, plain && 'badge--plain')}">${t}</span>`;
export const STATUS = { 'DP lunas': 'success', 'Lunas': 'success', 'Selesai': 'success', 'Dikirim': 'info', 'Menunggu DP': 'warning', 'Belum dibayar': 'warning', 'Cek bukti': 'info', 'Jatuh tempo': 'danger', 'Kedaluwarsa': 'danger', 'Dibatalkan': 'danger', 'Dibuka': 'success', 'Dijadwalkan': 'info', 'Ditutup': '', 'Draf': '', 'Aktif': 'success', 'Menunggu': 'warning', 'Terjadwal': 'info', 'Produksi': 'primary' };
export const status = (t) => badge(t, STATUS[t] ?? '');

/** <Field label hint prefix suffix /> */
export const field = (label, o = {}) => {
  const id = o.id || 'f-' + Math.random().toString(36).slice(2, 8);
  const type = o.type || 'text';
  const attrs = `id="${id}" name="${o.name || id}" type="${type}" ${o.value !== undefined ? `value="${esc(o.value)}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${o.required ? 'required' : ''} ${o.attrs || ''}`;
  let control;
  if (o.select) control = `<select id="${id}" name="${o.name || id}" class="select">${o.select.map((x) => `<option ${x === o.value ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
  else if (o.textarea) control = `<textarea id="${id}" name="${o.name || id}" class="textarea" ${o.ph ? `placeholder="${esc(o.ph)}"` : ''}>${o.value || ''}</textarea>`;
  else if (o.pre || o.suf || o.password) control = `<div class="input-group">${o.pre ? `<span class="input-group__addon">${o.pre}</span>` : ''}<input class="input" ${attrs}>${o.suf ? `<span class="input-group__addon">${o.suf}</span>` : ''}${o.password ? `<button type="button" class="input-group__addon input-group__addon--plain" data-password-toggle aria-label="Tampilkan sandi">${ic('eye', 'sm')}</button>` : ''}</div>`;
  else control = `<input class="input" ${attrs}>`;
  return `<div class="${cls('field', o.state && 'is-' + o.state, o.class)}" ${o.style ? `style="${o.style}"` : ''}>${label ? `<label class="label" for="${id}">${label}${o.opt ? ' <span class="opt">(opsional)</span>' : ''}</label>` : ''}${control}${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
};
export const check = (label, checked = false, name = '') => `<label class="check"><input type="checkbox" ${checked ? 'checked' : ''} ${name ? `name="${name}"` : ''}><span>${label}</span></label>`;
export const radio = (label, name, checked = false) => `<label class="radio"><input type="radio" name="${name}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
export const sw = (label, checked = false) => `<label class="switch"><input type="checkbox" role="switch" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
export const iconBox = (n, tone = '', o = {}) => `<span class="${cls('icon-box', tone && 'icon-box--' + tone, o.size && 'icon-box--' + o.size, o.round && 'icon-box--round')}">${ic(n, o.size === 'sm' ? 'sm' : '')}</span>`;
export const avatar = (initials, o = {}) => `<span class="${cls('avatar', o.size && 'avatar--' + o.size, o.tone && 'avatar--' + o.tone)}" aria-hidden="true">${initials}</span>`;
export const img = (r, slug, alt, c = 'thumb') => `<img class="${c}" src="${r}assets/img/produk/${slug}.svg" alt="${esc(alt)}" loading="lazy" width="400" height="400">`;
export const progress = (v, tone = '', label = '') => `<div class="${cls('progress', tone && 'progress--' + tone)}" role="progressbar" aria-valuenow="${Math.round(v)}" aria-valuemin="0" aria-valuemax="100" ${label ? `aria-label="${label}"` : ''}><div class="progress__bar" style="width:${v}%"></div></div>`;
export const qty = (v = 1, label = 'Jumlah') => `<div class="qty" data-qty><button type="button" aria-label="Kurangi">${ic('minus', 'sm')}</button><input type="number" value="${v}" min="0" max="999" aria-label="${label}"><button type="button" aria-label="Tambah">${ic('plus', 'sm')}</button></div>`;
export const kv = (a, b, c = '') => `<div class="${cls('kv', c)}"><span>${a}</span><span>${b}</span></div>`;
export const cardHead = (title, right = '', sub = '') => `<div class="card__head"><div class="stack gap-1"><h3 class="h4">${title}</h3>${sub ? `<span class="xs subtle">${sub}</span>` : ''}</div>${right}</div>`;
export const link = (t, href = '#') => `<a class="card-link" href="${href}">${t}${ic('chevR', 'sm')}</a>`;
export const stat = (label, value, note, icon, noteTone = 'success', o = {}) => `<div class="card stat"><div class="row between"><span class="stat__label">${label}</span>${iconBox(icon, '', { size: 'sm' })}</div><span class="stat__value" ${o.countup ? `data-countup="${o.countup}" data-prefix="${o.prefix || ''}" data-suffix="${o.suffix || ''}" data-decimals="${o.decimals || 0}"` : ''}>${value}</span><span class="stat__note t-${noteTone}">${note}</span></div>`;
export const userCell = (name, sub, initials, tone = '') => `<div class="cell-user">${avatar(initials, { tone })}<div class="cell-user__meta"><span class="semibold">${name}</span><span class="xs subtle">${sub}</span></div></div>`;
export const pager = (txt = 'Menampilkan 1–8 dari 248') => `<div class="row between wrap gap-3" style="padding:14px 16px;border-top:1px solid var(--border)"><span class="small muted">${txt}</span><nav class="pager" aria-label="Halaman"><a href="#" aria-label="Sebelumnya">${ic('chevL', 'sm')}</a><a href="#" class="is-active" aria-current="page">1</a><a href="#">2</a><a href="#">3</a><span>…</span><a href="#">31</a><a href="#" aria-label="Berikutnya">${ic('chevR', 'sm')}</a></nav></div>`;
export const tabs = (id, items, active = 0) => `<div class="tabs" role="tablist" data-tabs>${items.map(([t, n], i) => `<button class="tab" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === active}" ${i === active ? '' : 'tabindex="-1"'}>${t}${n !== undefined ? ` <span class="count">${n}</span>` : ''}</button>`).join('')}</div>`;
export const chips = (items, active = 0, o = {}) => `<div class="${cls('chips', o.scroll && 'chips--scroll')}" data-chip-group="${o.multi ? 'multi' : 'single'}">${items.map((t, i) => `<button type="button" class="chip ${i === active ? 'is-active' : ''}" aria-pressed="${i === active}">${t}</button>`).join('')}</div>`;

/** <Modal id title sub icon footer size /> — pakai <dialog> native */
export const modal = (id, title, body, foot, o = {}) => `<dialog id="${id}" class="${cls('modal', o.size && 'modal--' + o.size)}" aria-labelledby="${id}-title">
  ${o.bare ? body : `<div class="modal__head">${o.icon ? iconBox(o.icon, o.tone || 'accent') : ''}<div class="stack gap-1"><h2 id="${id}-title" class="modal__title">${title}</h2>${o.sub ? `<p class="small muted">${o.sub}</p>` : ''}</div><button class="modal__close" data-close aria-label="Tutup">${ic('x')}</button></div>
  <div class="modal__body">${body}</div>${foot ? `<div class="modal__foot">${foot}</div>` : ''}`}
</dialog>`;
export const sheet = (id, title, body) => `<dialog id="${id}" class="sheet" aria-labelledby="${id}-title"><span class="sheet__handle" aria-hidden="true"></span><div class="row between gap-3" style="margin-bottom:14px"><h2 id="${id}-title" class="h3">${title}</h2><button class="modal__close" data-close aria-label="Tutup">${ic('x')}</button></div>${body}</dialog>`;

/* =========================================================
   Dokumen HTML
   ========================================================= */
export const doc = ({ title, r, body, bodyClass = '', desc = 'Prapesan: sistem pre order untuk UMKM Indonesia.' }) => `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} · Prapesan</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#14213D">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(logoMark())}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${r}assets/css/tokens.css">
<link rel="stylesheet" href="${r}assets/css/base.css">
<link rel="stylesheet" href="${r}assets/css/components.css">
<link rel="stylesheet" href="${r}assets/css/layouts.css">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${body}
<script src="${r}assets/js/app.js" defer></script>
</body>
</html>
`;

/* =========================================================
   Layout: website publik
   ========================================================= */
const SITE_NAV = [['Fitur', 'fitur.html'], ['Untuk siapa', 'index.html#untuk-siapa'], ['Harga', 'harga.html'], ['Demo', 'demo.html'], ['FAQ', 'index.html#faq']];
export const siteHeader = (r, active = '') => `<header class="site-header"><div class="container site-header__inner">
  ${logo(r)}
  <nav class="site-nav" aria-label="Utama">${SITE_NAV.map(([t, h]) => `<a href="${r}${h}" ${t === active ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <div class="site-header__actions">${btn('Masuk', 'secondary', { size: 'sm', href: r + 'masuk.html' })}${btn('Coba gratis 14 hari', 'primary', { size: 'sm', href: r + 'daftar.html' })}</div>
  <button class="icon-btn menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu">${ic('menu')}</button>
</div></header>
<nav id="mobile-menu" class="mobile-menu" aria-label="Menu mobile">${SITE_NAV.map(([t, h]) => `<a class="mobile-menu__link" href="${r}${h}">${t}${ic('chevR')}</a>`).join('')}
  <div class="stack gap-3 mt-4">${btn('Coba gratis 14 hari', 'primary', { block: 1, href: r + 'daftar.html' })}${btn('Masuk', 'secondary', { block: 1, href: r + 'masuk.html' })}</div></nav>`;
export const siteFooter = (r) => `<footer class="site-footer"><div class="container">
  <div class="site-footer__grid">
    <div class="stack gap-4">${logo(r, true)}<p class="small" style="max-width:320px">Sistem pre order untuk UMKM Indonesia: pesanan, tagihan, dan rekap produksi dalam satu tempat.</p><a class="row gap-2 small" href="#">${ic('chat', 'sm')}Konsultasi via WhatsApp</a></div>
    <div><h4>Produk</h4><ul><li><a href="${r}fitur.html">Fitur</a></li><li><a href="${r}harga.html">Harga</a></li><li><a href="${r}demo.html">Demo</a></li><li><a href="${r}styleguide.html">Design system</a></li></ul></div>
    <div><h4>Untuk</h4><ul><li><a href="#">Fashion &amp; hijab</a></li><li><a href="#">Kuliner &amp; hampers</a></li><li><a href="#">Skincare lokal</a></li><li><a href="#">Kerajinan</a></li></ul></div>
    <div><h4>Bantuan</h4><ul><li><a href="#">Pusat bantuan</a></li><li><a href="#">Kebijakan privasi</a></li><li><a href="#">Syarat layanan</a></li><li><a href="${r}sitemap.html">Peta halaman</a></li></ul></div>
  </div>
  <div class="site-footer__bottom"><span>© 2027 Prapesan. Hak cipta dilindungi.</span><span>Dibangun oleh <b>selesaiin.web.id</b></span></div>
</div></footer>`;
export const sitePage = (o) => doc({ ...o, body: `<a class="sr-only" href="#konten">Lewati ke konten</a>${siteHeader(o.r, o.active)}<main id="konten">${o.body}</main>${siteFooter(o.r)}` });

/* =========================================================
   Layout: dashboard owner
   ========================================================= */
export const APP_NAV = [
  ['', [['Beranda', 'home', 'index.html'], ['Sesi PO', 'calendar', 'sesi-po.html'], ['Pesanan', 'cart', 'pesanan.html', 12], ['Tagihan', 'wallet', 'tagihan.html', 5]]],
  ['KATALOG', [['Produk', 'package', 'produk.html'], ['Level harga', 'tag', 'level-harga.html'], ['Mitra', 'users', 'mitra.html']]],
  ['ANALITIK', [['Rekap produksi', 'layers', 'rekap.html'], ['Laporan', 'chart', 'laporan.html']]],
];
const notifPanel = (r) => `<details class="dropdown"><summary class="icon-btn" aria-label="Notifikasi, 3 belum dibaca">${ic('bell')}<span class="icon-btn__dot"></span></summary>
  <div class="dropdown__menu dropdown__menu--wide"><div class="row between" style="padding:14px 16px"><span class="h4">Notifikasi</span><a class="xs semibold" href="#">Tandai semua dibaca</a></div>
  ${[['wallet', 'success', 'DP Rp 1.061.000 diterima', 'Nisa Collection · VA BCA', '2 mnt', 1], ['eye', 'info', 'Bukti transfer perlu dicek', 'Toko Zahwa · Rp 12.150.000', '14 mnt', 1], ['cart', '', '3 pesanan baru', 'PO Lebaran · Batch 2', '1 jam', 1], ['user', 'warning', 'Laila Store ingin bergabung', 'Mendaftar sebagai Reseller', '3 jam', 0]].map(([i, t, a, b, w, u]) => `<a href="${r}app/pesanan.html" class="notif ${u ? 'is-unread' : ''}">${iconBox(i, t, { size: 'sm', round: 1 })}<div class="grow"><div class="small semibold">${a}</div><div class="xs subtle">${b}</div></div><div class="stack end gap-2"><span class="xs subtle">${w}</span>${u ? '<span class="notif__dot"></span>' : ''}</div></a>`).join('')}
  <a class="row center small semibold" style="padding:12px;border-top:1px solid var(--border)" href="#">Lihat semua notifikasi</a></div></details>`;
const cmdk = (r) => `<dialog id="cmdk" class="modal cmdk" aria-label="Pencarian cepat"><div class="cmdk__input">${ic('search')}<input type="text" placeholder="Cari mitra, pesanan, atau aksi…" autofocus aria-label="Kata kunci"><span class="kbd">Esc</span></div>
  <div style="padding-bottom:8px;max-height:60vh;overflow:auto">
  <div class="cmdk__group">MITRA</div>${[['Nisa Collection', 'Reseller · Bandung'], ['Toko Zahwa', 'Distributor · Medan'], ['Annisa Hijab', 'Agen · Pekanbaru']].map(([a, b]) => `<a class="cmdk__item" href="${r}app/mitra-detail.html">${ic('user', 'sm')}<span class="grow">${a}</span><span class="xs subtle">${b}</span></a>`).join('')}
  <div class="cmdk__group">PESANAN</div>${[['PO-2B-0253 · Nisa Collection', 'Rp 2.122.000'], ['PO-2B-0246 · Toko Zahwa', 'Rp 24.300.000']].map(([a, b]) => `<a class="cmdk__item" href="${r}app/pesanan-detail.html">${ic('cart', 'sm')}<span class="grow">${a}</span><span class="xs subtle">${b}</span></a>`).join('')}
  <div class="cmdk__group">AKSI CEPAT</div><a class="cmdk__item" href="${r}app/sesi-po-baru.html">${ic('plus', 'sm')}<span class="grow">Buat sesi PO baru</span></a><a class="cmdk__item" href="${r}app/produk-form.html">${ic('package', 'sm')}<span class="grow">Tambah produk</span></a><a class="cmdk__item" href="${r}app/rekap.html">${ic('layers', 'sm')}<span class="grow">Lihat rekap produksi</span></a>
  </div><div class="row gap-4 xs subtle" style="padding:10px 20px;border-top:1px solid var(--border)"><span>↑↓ pilih</span><span>↵ buka</span><span>Esc tutup</span></div></dialog>`;
export const appPage = (o) => {
  const r = o.r;
  const nav = APP_NAV.map(([g, items]) => `${g ? `<div class="sidebar__label">${g}</div>` : ''}${items.map(([t, i, h, n]) => `<a class="nav-item" href="${r}app/${h}" ${t === o.active ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span>${n ? `<span class="count">${n}</span>` : ''}</a>`).join('')}`).join('');
  const body = `<a class="sr-only" href="#konten">Lewati ke konten</a><div class="app">
  <aside class="sidebar" aria-label="Navigasi dashboard">
    <div class="sidebar__brand">${logo(r)}</div>
    <div class="sidebar__store">${avatar('NL', { tone: 'accent' })}<div class="grow"><div class="small strong truncate">Nurra Label</div><div class="xs subtle">Paket Usaha · uji coba 9 hari</div></div>${ic('chevD', 'sm')}</div>
    <nav class="stack gap-1">${nav}</nav>
    <div class="sidebar__foot"><a class="nav-item" href="${r}app/pengaturan.html" ${o.active === 'Pengaturan' ? 'aria-current="page"' : ''}>${ic('settings')}<span>Pengaturan</span></a><a class="nav-item" href="${r}app/langganan.html" ${o.active === 'Langganan' ? 'aria-current="page"' : ''}>${ic('card')}<span>Langganan</span></a><div class="sidebar__credit">Dibangun oleh <b>selesaiin.web.id</b></div></div>
  </aside>
  <div class="sidebar-backdrop"></div>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn show-mobile" data-sidebar-toggle aria-label="Buka navigasi" style="display:none">${ic('menu')}</button>
      <button class="search hide-mobile" data-open="cmdk" aria-label="Buka pencarian">${ic('search', 'sm')}<span class="grow" style="text-align:left">Cari pesanan, produk, mitra…</span><span class="kbd">Ctrl K</span></button>
      <div class="topbar__actions">${btn('Lihat toko', 'secondary', { size: 'sm', icon: 'globe', href: r + 'toko/index.html', class: 'hide-mobile' })}<button class="icon-btn show-mobile" data-open="cmdk" aria-label="Cari" style="display:none">${ic('search')}</button>${notifPanel(r)}
        <details class="dropdown"><summary class="user-btn" aria-label="Menu akun">${avatar('RA')}<span class="stack hide-mobile" style="line-height:1.2"><span class="small semibold">Rina Aulia</span><span class="xs subtle">Owner</span></span></summary>
        <div class="dropdown__menu"><a class="dropdown__item" href="${r}app/pengaturan.html">${ic('user', 'sm')}Profil</a><a class="dropdown__item" href="${r}app/pengaturan-tim.html">${ic('users', 'sm')}Tim &amp; akses</a><a class="dropdown__item" href="#">${ic('chat', 'sm')}Bantuan</a><hr class="divider" style="margin:6px 0"><a class="dropdown__item dropdown__item--danger" href="${r}masuk.html">${ic('logout', 'sm')}Keluar</a></div></details>
      </div>
    </header>
    <main id="konten" class="content">
      <div class="page-head"><div class="page-head__title">${o.crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${o.crumbs}</nav>` : ''}<div class="row gap-3 wrap"><h1 class="h2">${o.heading}</h1>${o.headBadge || ''}</div>${o.sub ? `<p class="muted small">${o.sub}</p>` : ''}</div>${o.actions ? `<div class="page-head__actions">${o.actions}</div>` : ''}</div>
      ${o.body}
    </main>
  </div>
</div>
${o.modals || ''}${cmdk(r)}`;
  return doc({ title: o.title || o.heading, r, body });
};
export const crumb = (r, items) => items.map(([t, h], i) => h ? `<a href="${r}app/${h}">${t}</a>${ic('chevR', 'sm')}` : `<span aria-current="page">${t}</span>`).join('');

/* =========================================================
   Layout: portal reseller (toko)
   ========================================================= */
export const STORE_NAV = [['Katalog', 'grid', 'index.html'], ['Keranjang', 'cart', 'keranjang.html', 3], ['Pesanan', 'package', 'pesanan.html'], ['Tagihan', 'wallet', 'tagihan.html', 2], ['Akun', 'user', 'akun.html']];
export const storePage = (o) => {
  const r = o.r;
  const body = `<a class="sr-only" href="#konten">Lewati ke konten</a><div class="store">
  <header class="store-header"><div class="container store-header__inner">
    ${o.back ? `<a href="${o.back}" class="icon-btn" aria-label="Kembali">${ic('chevL')}</a>` : `<a href="${r}toko/index.html" class="row gap-3">${avatar('NL', { tone: 'accent' })}<span class="stack" style="line-height:1.2"><span class="semibold">Nurra Label</span><span class="xs subtle">Harga Reseller · Nisa Collection</span></span></a>`}
    ${o.back ? `<div class="stack grow" style="line-height:1.25"><span class="semibold">${o.heading}</span>${o.sub ? `<span class="xs subtle">${o.sub}</span>` : ''}</div>` : ''}
    <nav class="store-nav" aria-label="Navigasi toko">${STORE_NAV.map(([t, i, h, n]) => `<a href="${r}toko/${h}" ${t === o.active ? 'aria-current="page"' : ''}>${ic(i, 'sm')}${t}${n ? `<span class="count">${n}</span>` : ''}</a>`).join('')}</nav>
    <div class="row gap-2" style="margin-left:auto">${o.right ?? `<a class="icon-btn" href="${r}toko/notifikasi.html" aria-label="Notifikasi">${ic('bell')}<span class="icon-btn__dot"></span></a>`}</div>
  </div></header>
  <main id="konten" class="container store-main ${o.narrow ? 'store-main--narrow' : ''}">${o.body}</main>
  ${o.noTabbar ? '' : `<nav class="tabbar" aria-label="Navigasi bawah">${STORE_NAV.map(([t, i, h, n]) => `<a href="${r}toko/${h}" ${t === o.active ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span>${n ? `<span class="count">${n}</span>` : ''}</a>`).join('')}</nav>`}
</div>${o.modals || ''}`;
  return doc({ title: o.title || o.heading, r, body });
};
