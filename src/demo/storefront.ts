// Portal reseller: keranjang yang menghitung ulang, tambah ke keranjang, alamat, kuitansi, QR, akun.
import { $, $$, flash, num, rp, toast } from '@/lib/ui';
import { register, removeWithUndo } from './actions';
import { brandHtml, download, printPreview } from './files';
import { formDialog, h } from './modal';
import { get, set, update } from './store';

// `unit` = harga level sebelum diskon jumlah; diskon >= 12 pcs hanya dihitung di recalc()
type Line = { name: string; img: string; variant: string; qty: number; unit: number };
type Cart = { qty: Record<string, number>; removed: string[]; added: Line[] };
const cart = () => get<Cart>('cart', { qty: {}, removed: [], added: [] });
const saveCart = (fn: (c: Cart) => Cart) => update<Cart>('cart', { qty: {}, removed: [], added: [] }, fn);
const DEFAULT_LINES = 3;
const lineKey = (l: { name: string; variant: string }) => `${l.name}|${l.variant}`;
export const cartCount = () => { const c = cart(); return DEFAULT_LINES - c.removed.length + c.added.length; };

function syncBadges(bounce = false) {
  $$('a[href="/toko/keranjang"] .count').forEach((b) => { b.textContent = String(Math.max(0, cartCount())); if (bounce) flash(b); });
}

/** Simpan baris keranjang baru (atau tambah jumlah bila varian sama). */
function addLine(l: Line) {
  saveCart((c) => {
    const hit = c.added.find((x) => lineKey(x) === lineKey(l));
    if (hit) hit.qty += l.qty; else c.added.push(l);
    return c;
  });
  $$('a[href="/toko/keranjang"] .count').forEach((b) => { b.dataset.next = String(cartCount()); });
}

/* ---------- Keranjang ---------- */
const articles = () => $$('main article');
let cartList: HTMLElement | null = null;
function recalc() {
  let pcs = 0, sub = 0, disc = 0;
  articles().forEach((a) => {
    const q = parseInt($<HTMLInputElement>('input', a)?.value || '0', 10) || 0;
    const unit = +(a.dataset.unit || 0);
    $('.price', a)!.textContent = rp(unit * q);
    pcs += q; sub += unit * q; if (q >= 12) disc += 5000 * q;
  });
  const total = sub - disc;
  setSummary({ pcs, sub, disc, total });
  set('cart:summary', { pcs, sub, disc, total });
  if (!articles().length && !$('.demo-cart-empty') && cartList) {
    cartList.prepend(h('div', { class: 'card empty demo-cart-empty' }, h('p', { text: 'Keranjang kosong. Yuk pilih produk dari katalog PO.' }), h('a', { class: 'btn btn--primary', href: '/toko', text: 'Lihat katalog' })));
  }
}

function setSummary(s: { pcs: number; sub: number; disc: number; total: number }) {
  $$('main .kv').forEach((kv) => {
    const [k, v] = [kv.children[0] as HTMLElement, kv.children[1] as HTMLElement];
    const label = k.textContent || '';
    if (/^Subtotal/.test(label)) { k.textContent = `Subtotal (${s.pcs} pcs)`; v.textContent = rp(s.sub); }
    else if (/Diskon jumlah/.test(label)) v.textContent = s.disc ? `− ${rp(s.disc)}` : rp(0);
    else if (kv.classList.contains('kv--total')) v.textContent = rp(s.total);
    else if (/DP 50%/.test(label)) { const b = $('b', v) || v; b.textContent = rp(s.total / 2); }
  });
}

function bindCart(signal: AbortSignal) {
  const tpl = articles()[0]?.cloneNode(true) as HTMLElement | undefined;
  cartList = articles()[0]?.parentElement || null;
  const c = cart();
  articles().forEach((a) => {
    const name = $('.semibold', a)!.textContent!.trim();
    const input = $<HTMLInputElement>('input', a)!;
    a.dataset.key = name;
    a.dataset.unit = String(Math.round(num($('.price', a)!.textContent) / (+input.value || 1)));
    if (c.removed.includes(name)) a.remove();
    else if (c.qty[name] !== undefined) input.value = String(c.qty[name]);
  });
  if (tpl) c.added.forEach((l) => {
    const a = tpl.cloneNode(true) as HTMLElement;
    const img = $<HTMLImageElement>('img', a)!; img.src = l.img; img.alt = l.name;
    $('.semibold', a)!.textContent = l.name;
    $('.xs.subtle', a)!.textContent = l.variant;
    const input = $<HTMLInputElement>('input', a)!; input.value = String(l.qty); input.setAttribute('aria-label', `Jumlah ${l.name}`);
    $('[data-act]', a)?.setAttribute('aria-label', `Hapus ${l.name}`);
    a.dataset.key = lineKey(l); a.dataset.unit = String(l.unit);
    const last = articles().at(-1);
    if (last) last.after(a); else cartList?.prepend(a);
  });
  recalc();
  $('main')!.addEventListener('change', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('article');
    if (!a) return;
    const q = parseInt((e.target as HTMLInputElement).value, 10) || 0;
    saveCart((x) => { const add = x.added.find((l) => lineKey(l) === a.dataset.key); if (add) add.qty = q; else x.qty[a.dataset.key!] = q; return x; });
    recalc();
  }, { signal });
}

/* ---------- Halaman produk ---------- */
function bindProduct(signal: AbortSignal) {
  const main = $<HTMLImageElement>('.pdp > .stack > .pdp__img img');
  $$('.pdp button.pdp__img').forEach((t) => t.addEventListener('click', () => {
    const src = $<HTMLImageElement>('img', t)?.src;
    if (main && src) { main.src = src; flash(main.parentElement); }
    $$<HTMLElement>('.pdp button.pdp__img').forEach((x) => { x.style.outline = x === t ? '2px solid var(--primary)' : ''; x.style.outlineOffset = '2px'; });
  }, { signal }));
  // tombol utama "Tambah ke keranjang": ukuran & jumlah dari halaman
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-toast*="Masuk keranjang"]');
    if (!b) return;
    const size = $('main [data-chip-group] .chip.is-active')?.textContent?.trim() || 'M';
    const qty = parseInt(b.closest('.row')?.querySelector<HTMLInputElement>('input')?.value || '1', 10) || 1;
    if (qty < 1) { e.stopImmediatePropagation(); toast({ title: 'Isi jumlah dulu', tone: 'light' }); return; }
    addLine({ name: 'Gamis Alesha', img: '/assets/img/produk/gamis-alesha.webp', variant: `Dusty Rose · ${size}${qty}`, qty, unit: 215000 });
    b.dataset.toast = JSON.stringify({ title: 'Masuk keranjang', desc: `Gamis Alesha · ukuran ${size} · ${qty} pcs` });
  }, { capture: true, signal });
  // sheet varian: total ikut jumlah per ukuran
  const sheet = document.getElementById('s-varian');
  const cta = sheet && $<HTMLAnchorElement>('a.btn', sheet);
  if (sheet && cta) {
    const upd = () => {
      const qs = $$<HTMLInputElement>('input[type=number]', sheet).map((i) => parseInt(i.value, 10) || 0);
      const pcs = qs.reduce((a, b) => a + b, 0);
      const total = pcs * 215000 - (pcs >= 12 ? pcs * 5000 : 0);
      $('span', cta)!.textContent = pcs ? `Masukkan ${pcs} pcs ke keranjang · ${rp(total)}` : 'Pilih jumlah dulu';
      const alert = $('.alert span', sheet);
      if (alert) alert.textContent = pcs >= 12 ? 'Diskon jumlah ≥ 12 pcs (Rp 5.000/pcs) sudah tercapai!' : `Tambah ${12 - pcs} pcs lagi untuk diskon jumlah Rp 5.000/pcs.`;
      return { pcs, qs };
    };
    sheet.addEventListener('change', upd, { signal });
    upd();
    cta.addEventListener('click', (e) => {
      const { pcs, qs } = upd();
      if (!pcs) { e.preventDefault(); return; }
      const variant = 'Dusty Rose · ' + ['S', 'M', 'L', 'XL'].map((s, i) => (qs[i] ? `${s}${qs[i]}` : '')).filter(Boolean).join(' ');
      addLine({ name: 'Gamis Alesha', img: '/assets/img/produk/gamis-alesha.webp', variant, qty: pcs, unit: 215000 });
    }, { signal });
  }
}

/* ---------- Alamat & profil ---------- */
type Addr = { penerima: string; hp: string; alamat: string; kota: string; pos: string };
function applyAddress(a: Addr) {
  const box = $$('main section.card').find((s) => /Alamat pengiriman/.test(s.textContent || ''));
  const body = box && $('.card__body', box);
  if (!body) return;
  $('.semibold', body)!.textContent = `${a.penerima} · ${a.hp}`;
  $('.muted', body)!.textContent = `${a.alamat}, ${a.kota} ${a.pos}`;
}
const editAddress = () => {
  const a = get<Addr>('address', { penerima: 'Nisa Collection', hp: '0857 1234 9988', alamat: 'Jl. Sukajadi No. 14', kota: 'Bandung, Jawa Barat', pos: '40162' });
  formDialog({
    title: 'Alamat pengiriman', submit: 'Simpan alamat',
    fields: [
      { name: 'penerima', label: 'Nama penerima', value: a.penerima, required: true, half: true },
      { name: 'hp', label: 'Nomor HP', type: 'tel', value: a.hp, required: true, half: true },
      { name: 'alamat', label: 'Alamat lengkap', type: 'textarea', value: a.alamat, required: true },
      { name: 'kota', label: 'Kota / provinsi', value: a.kota, required: true, half: true },
      { name: 'pos', label: 'Kode pos', value: a.pos, required: true, half: true },
    ],
    onSubmit: (v) => { set('address', v); applyAddress(v as Addr); toast({ title: 'Alamat disimpan', desc: `${v.kota} ${v.pos}`, tone: 'light' }); },
  });
};

register({
  'cart-remove': (el) => {
    const a = el.closest<HTMLElement>('article')!;
    const key = a.dataset.key!;
    const added = cart().added.find((l) => lineKey(l) === key);
    removeWithUndo(a, 'Dihapus dari keranjang',
      () => { saveCart((c) => (added ? { ...c, added: c.added.filter((l) => lineKey(l) !== key) } : { ...c, removed: [...c.removed, key] })); recalc(); syncBadges(true); },
      () => { saveCart((c) => (added ? { ...c, added: [...c.added, added] } : { ...c, removed: c.removed.filter((r) => r !== key) })); $('.demo-cart-empty')?.remove(); recalc(); syncBadges(true); });
  },
  'address-edit': editAddress,
  'profile-edit': () => {
    const p = get('profile', { toko: 'Nisa Collection', nama: 'Nisa Rahmawati', hp: '0857 1234 9988' });
    formDialog({
      title: 'Profil reseller', submit: 'Simpan profil',
      fields: [
        { name: 'toko', label: 'Nama toko', value: p.toko, required: true },
        { name: 'nama', label: 'Nama pemilik', value: p.nama, required: true },
        { name: 'hp', label: 'Nomor WhatsApp', type: 'tel', value: p.hp, required: true },
      ],
      onSubmit: (v) => { set('profile', v); const t = $('main h1, main .h3'); if (t && /Nisa|Collection/.test(t.textContent || '')) t.textContent = v.toko; toast({ title: 'Profil diperbarui', tone: 'light' }); },
    });
  },
  'print-receipt': (el) => {
    const a = el.closest('article')!;
    const inv = $('.semibold', a)?.textContent?.trim() || 'INV';
    const desc = $('.xs', a)?.textContent?.trim() || '';
    const amount = $('.price', a)?.textContent?.trim() || '';
    printPreview(`Kuitansi ${inv}`, `<div class="row">${brandHtml()}<div style="text-align:right"><h2>KUITANSI</h2><div class="muted">${inv}</div></div></div>
      <div style="margin:28px 0;padding:18px;border:1px solid #E3E9F2;border-radius:12px"><div class="row"><span class="muted">Diterima dari</span><b>Nisa Collection</b></div><div class="row"><span class="muted">Untuk</span><b>${desc}</b></div><div class="row"><span class="muted">Metode</span><b>Virtual Account BCA</b></div><div class="row" style="margin-top:12px"><span class="muted">Jumlah</span><span class="total">${amount}</span></div></div>
      <div class="row"><span class="pill">LUNAS</span><span class="muted">Pekanbaru, 8 Mar 2027 · dicatat otomatis oleh Prapesan</span></div>`);
  },
  'download-qr': (el) => {
    const svg = el.closest('[role=tabpanel], .card, section')?.querySelector('svg:not(.ic)') || el.parentElement?.querySelector('svg');
    if (!svg) return;
    const s = svg.cloneNode(true) as SVGElement;
    s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    download('qris-INV-0412.svg', s.outerHTML, 'image/svg+xml');
    toast({ title: 'QR diunduh', desc: 'qris-INV-0412.svg', tone: 'light' });
  },
});

export function bindStorefront(path: string, signal: AbortSignal) {
  if (!path.startsWith('/toko')) return;
  syncBadges();
  if (path === '/toko/keranjang') bindCart(signal);
  if (path === '/toko/produk') bindProduct(signal);
  if (path === '/toko/checkout' || path === '/toko/bayar') {
    const s = get<{ pcs: number; sub: number; disc: number; total: number } | null>('cart:summary', null);
    if (s) {
      setSummary(s);
      const dp = $('main .display.num'); if (dp) dp.textContent = rp(s.total / 2);
    }
    const a = get<Addr | null>('address', null); if (a) applyAddress(a);
  }
}
