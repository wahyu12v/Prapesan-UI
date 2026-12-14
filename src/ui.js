// Prapesan UI kit — icons (Lucide, ISC) + helpers. Rendered to PNG by render.mjs
const P = {
  wifi:'<path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.8a15 15 0 0 1 20 0"/><path d="M12 20h.01"/>',
  home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  package:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/>',
  calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11"/>',
  chart:'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  settings:'<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  card:'<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>',
  chevR:'<path d="m9 18 6-6-6-6"/>', chevD:'<path d="m6 9 6 6 6-6"/>', chevL:'<path d="m15 18-6-6 6-6"/>', chevU:'<path d="m18 15-6-6-6 6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  filter:'<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',
  arrowR:'<path d="M5 12h14M12 5l7 7-7 7"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
  wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  qr:'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
  chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  eye:'<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  trend:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  sparkle:'<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
  grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  edit:'<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
  trash:'<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
  pin:'<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  bank:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
  printer:'<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  sheet:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
};
const ic = (n, s = 20, cls = '') => `<svg class="i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
const btn = (l, t = 'primary', o = {}) => `<span class="btn ${t} ${o.sm ? 'sm' : ''} ${o.block ? 'block' : ''}" style="${o.style || ''}">${o.icon ? ic(o.icon, o.sm ? 16 : 18) : ''}${l}${o.iconR ? ic(o.iconR, o.sm ? 16 : 18) : ''}</span>`;
const badge = (l, t = '') => `<span class="badge ${t}">${l}</span>`;
const field = (l, v, o = {}) => `<div class="field" style="${o.style || ''}">${l ? `<label>${l}${o.opt ? ' <span class="subtle" style="font-weight:500">(opsional)</span>' : ''}</label>` : ''}<div class="inp ${o.ph ? 'ph' : ''} ${o.focus ? 'focus' : ''}">${o.icon ? `<span class="subtle">${ic(o.icon, 18)}</span>` : ''}${o.pre ? `<span class="affix">${o.pre}</span>` : ''}<span class="grow">${v}</span>${o.suf ? `<span class="affix">${o.suf}</span>` : ''}${o.sufIc ? `<span class="subtle">${ic(o.sufIc, 18)}</span>` : ''}</div>${o.hint ? `<div class="hint ${o.hintCls || ''}">${o.hint}</div>` : ''}</div>`;
const chk = (on = true) => `<span class="check ${on ? 'on' : ''}">${on ? ic('check', 14) : ''}</span>`;
const logo = (dark = false, s = 1) => `<span class="row" style="gap:${10 * s}px"><svg width="${32 * s}" height="${32 * s}" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="${dark ? '#F7F3EA' : '#14213D'}"/><path d="M11 25V9h6.2a5 5 0 0 1 0 10H11" fill="none" stroke="${dark ? '#14213D' : '#F7F3EA'}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22.5" cy="23.5" r="3.4" fill="#F2B705"/></svg><span style="font-family:'Outfit';font-weight:700;font-size:${21 * s}px;letter-spacing:-.03em;color:${dark ? '#fff' : 'var(--text)'}">prapesan</span></span>`;
const icb = (n, bg = 'primary-soft', c = 'primary', s = 40, is = 20, r = 10) => `<span class="icbox" style="width:${s}px;height:${s}px;border-radius:${r}px;background:var(--${bg});color:var(--${c})">${ic(n, is)}</span>`;
const av = (t, s = 36, bg = 'primary-soft', c = 'primary') => `<span class="av" style="width:${s}px;height:${s}px;background:var(--${bg});color:var(--${c});font-size:${Math.round(s / 3)}px">${t}</span>`;
const prog = (p, c = 'primary', h = 6) => `<div class="prog" style="height:${h}px"><i style="width:${Math.round(p * 100)}%;background:var(--${c})"></i></div>`;
// fabric "photo" placeholder with garment silhouette
const TONES = { cookie:['#F6E7C8','#E9C98F','#9A6A2E'], coffee:['#EADBC8','#C9A988','#5B3A21'], mint:['#E2F1EC','#B8DCCF','#3F7D68'], straw:['#F4EBD3','#E2CF9F','#8C7340'], rose:['#F3D3DA','#E2AFBC','#B97A8C'], navy:['#D5DAE6','#9AA6C2','#2F3B5C'], mocca:['#E9DCCF','#CDB49C','#7C5E46'], sage:['#DCE5DA','#B4C6AE','#5E7558'], sand:['#F3EADF','#E2D0BA','#A88B67'], plum:['#EAD7E4','#C9A2BE','#6E3B61'], olive:['#E6E4D2','#C6C29A','#6A6638'], cream:['#F7F1E7','#EADFCB','#B6A27E'] };
const SIL = {
  gamis:'<path d="M42 10c2-5 14-5 16 0l4 8 13 8c3 2 4 5 3 8l-6 14-7-3 6 72H29l6-72-7 3-6-14c-1-3 0-6 3-8l13-8z"/>',
  hijab:'<path d="M50 8c-14 0-23 11-23 25 0 9 3 15 3 21-6 10-14 26-14 50h68c0-24-8-40-14-50 0-6 3-12 3-21C73 19 64 8 50 8z"/><ellipse cx="50" cy="36" rx="12" ry="15" fill="rgba(255,255,255,.18)"/>',
  khimar:'<path d="M50 6c-13 0-21 10-21 23 0 6 2 11 2 15L12 92c-2 6 2 12 8 12h60c6 0 10-6 8-12L69 44c0-4 2-9 2-15C71 16 63 6 50 6z"/><ellipse cx="50" cy="30" rx="11" ry="14" fill="rgba(255,255,255,.18)"/>',
  jar:'<path d="M34 22h32v10c8 4 12 12 12 22v38c0 7-5 12-12 12H34c-7 0-12-5-12-12V54c0-10 4-18 12-22z"/><rect x="30" y="10" width="40" height="12" rx="4"/><circle cx="40" cy="66" r="5" fill="rgba(255,255,255,.35)"/><circle cx="58" cy="78" r="6" fill="rgba(255,255,255,.35)"/><circle cx="50" cy="56" r="4" fill="rgba(255,255,255,.35)"/>',
  box:'<rect x="14" y="40" width="72" height="62" rx="6"/><rect x="10" y="28" width="80" height="16" rx="5"/><rect x="45" y="28" width="10" height="74" fill="rgba(255,255,255,.4)"/><path d="M50 28c-8-14-24-14-24-4s16 4 24 4zm0 0c8-14 24-14 24-4s-16 4-24 4z"/>',
  bottle:'<rect x="40" y="6" width="20" height="16" rx="3"/><path d="M36 22h28l4 10v66c0 5-4 8-8 8H40c-4 0-8-3-8-8V32z"/><rect x="38" y="52" width="24" height="26" rx="3" fill="rgba(255,255,255,.4)"/>',
  bag:'<path d="M34 34c0-12 7-20 16-20s16 8 16 20" fill="none" stroke-width="6" stroke="currentColor"/><path d="M18 36h64l-6 70H24z"/><path d="M24 54h52M22 72h56M20 90h60" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"/>',
  set:'<path d="M40 8c2-4 18-4 20 0l3 7 12 7c3 2 4 5 3 8l-4 14-7-2 2 26H31l2-26-7 2-4-14c-1-3 0-6 3-8l12-7z"/><path d="M32 72h36l6 40H58l-8-30-8 30H26z" opacity=".85"/>',
};
const photo = (kind = 'gamis', tone = 'rose', h = 160, r = 12, o = {}) => { const t = TONES[tone]; return `<div class="photo" style="height:${h}px;border-radius:${r}px;background:radial-gradient(120% 80% at 30% 15%,${t[0]} 0%,${t[1]} 70%);${o.w ? `width:${o.w}px;flex:none;` : ''}${o.style || ''}"><svg class="sil" viewBox="0 0 100 112" style="fill:${t[2]};color:${t[2]};opacity:.92"><g>${SIL[kind]}</g></svg>${o.overlay || ''}</div>`; };
const rp = n => 'Rp ' + n.toLocaleString('id-ID');
// desktop app shell
const NAVS = [['UTAMA', [['Beranda', 'home'], ['Sesi PO', 'calendar'], ['Pesanan', 'cart', 12], ['Tagihan', 'receipt', 5]]], ['KATALOG', [['Produk', 'package'], ['Level harga', 'tag'], ['Mitra', 'users']]], ['ANALITIK', [['Rekap produksi', 'layers'], ['Laporan', 'chart']]]];
const navItem = (l, i, a, c) => `<div class="nav ${a ? 'on' : ''}">${ic(i, 20)}<span>${l}</span>${c ? `<span class="cnt">${c}</span>` : ''}</div>`;
const sidebar = active => `<aside class="side"><div style="padding:0 8px">${logo()}</div>
<div class="row g10" style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--bg)">${av('NL', 36, 'accent-soft', 'accent')}<div class="col grow"><span class="lm">Nurra Label</span><span class="cap subtle">Paket Usaha · uji coba 9 hari</span></div><span class="subtle">${ic('chevD', 16)}</span></div>
${NAVS.map(([g, items]) => `<div class="col g4"><div class="over" style="color:var(--text-subtle);padding:0 12px 4px">${g}</div>${items.map(([l, i, c]) => navItem(l, i, l === active, c)).join('')}</div>`).join('')}
<div class="grow"></div><div class="col g4">${navItem('Pengaturan', 'settings', active === 'Pengaturan')}${navItem('Langganan', 'card', active === 'Langganan')}</div>
<div class="cap subtle" style="padding:4px 12px">Dibangun oleh <b style="color:var(--text-muted)">selesaiin.web.id</b></div></aside>`;
const topbar = () => `<div class="top"><div class="search">${ic('search', 18)}<span class="grow">Cari pesanan, produk, atau mitra…</span><span class="kbd">Ctrl K</span></div>
<div class="row g16">${btn('Lihat toko', 'secondary', { sm: 1, icon: 'globe' })}<span class="iconbtn" style="color:var(--text-muted)">${ic('bell', 20)}<i style="position:absolute;top:8px;right:9px;width:8px;height:8px;border-radius:50%;background:var(--primary);border:2px solid #fff"></i></span>
<div class="row g10">${av('RA', 36)}<div class="col"><span class="lm">Rina Aulia</span><span class="cap subtle">Owner</span></div></div></div></div>`;
const shell = (active, title, sub, actions, body, o = {}) => `<div class="app">${sidebar(active)}<main class="grow col">${topbar()}<div class="content">
${o.crumb ? `<div class="row g6 cap subtle">${o.crumb}</div>` : ''}<div class="row between ${o.headAlign || ''}"><div class="col g4"><div class="row g12"><h1 class="h2">${title}</h1>${o.titleBadge || ''}</div>${sub ? `<p class="bs muted">${sub}</p>` : ''}</div><div class="row g12">${actions || ''}</div></div>${body}</div></main></div>`;
const statCard = (l, v, n, i, nc = 'ok') => `<div class="card p20 col g12 grow"><div class="row between"><span class="lm muted">${l}</span>${icb(i, 'primary-soft', 'primary', 36, 18)}</div><div class="num">${v}</div><div class="cap ${nc}">${n}</div></div>`;
// phone shell
const sbar = (dark = false) => `<div class="sbar" style="${dark ? 'color:#fff' : ''}"><span>09.41</span><span class="row g6">${ic('chart', 14)}<span style="font-size:12px">5G</span><span style="width:24px;height:12px;border:1.5px solid currentColor;border-radius:4px;position:relative;display:inline-block"><i style="position:absolute;inset:1.5px;right:4px;background:currentColor;border-radius:2px"></i></span></span></div>`;
const appbar = (title, o = {}) => `<div class="appbar">${o.back ? `<span class="iconbtn" style="border:none;width:36px">${ic('chevL', 22)}</span>` : ''}${o.left || ''}<div class="col grow"><span class="h4" style="font-size:17px">${title}</span>${o.sub ? `<span class="cap subtle">${o.sub}</span>` : ''}</div>${o.right || ''}</div>`;
const tabbar = (items, active) => `<nav class="tabbar">${items.map(([l, i, d]) => `<div class="tab ${l === active ? 'on' : ''}">${ic(i, 22)}<span>${l}</span>${d ? `<span class="dot">${d}</span>` : ''}</div>`).join('')}</nav>`;
const OWNER_TABS = [['Beranda', 'home'], ['Pesanan', 'cart', 12], ['Tagihan', 'receipt', 5], ['Produk', 'package'], ['Lainnya', 'grid']];
const MITRA_TABS = [['Katalog', 'grid'], ['Keranjang', 'cart', 3], ['Pesanan', 'package'], ['Tagihan', 'receipt', 1], ['Akun', 'user']];
const phone = (inner, o = {}) => `<div class="phone ${o.auto ? 'auto' : ''}" style="${o.style || ''}">${o.noBar ? '' : sbar(o.darkBar)}${inner}</div>`;
window.S = {};
