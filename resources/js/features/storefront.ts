// Portal reseller: keranjang, tambah ke keranjang, checkout, alamat, kuitansi, QR.
import { $, $$, bump, flash, rp, toast } from '../lib/ui';
import { formDialog } from '../lib/dialog';
import { brandHtml, download, printPreview } from '../lib/files';
import { send, type Reply } from '../lib/http';
import { refresh } from '../lib/live';
import { fail, register } from './actions';
import { esc } from './orders';

type Cart = { qty: number; count: number; subtotal: string; discount: string; total: string; deposit: string };
type CartReply = Reply & { cart: Cart };

function setBadges(count: number, bounce = true) {
  $$('[data-cart-link] .count').forEach((b) => { b.textContent = String(count); b.hidden = count === 0; if (bounce) bump(b); });
}

function setSummary(cart: Cart) {
  $$('[data-cart]').forEach((el) => { el.textContent = String(cart[el.dataset.cart as keyof Cart]); });
}

/** Tambah ke keranjang, lalu gambar produk "terbang" ke ikon keranjang (bila animasi aktif). */
async function addToCart(source: HTMLElement, sizes: Record<string, number>) {
  const { url, product } = $('[data-product]')!.dataset as Record<string, string>;
  const color = $('[data-color].is-active')?.dataset.color ?? '';
  const reply = await send<CartReply>('POST', url, { product, color, sizes });
  $$('[data-cart-link] .count').forEach((b) => { b.dataset.next = String(reply.cart.count); });
  const animated = !document.dispatchEvent(new CustomEvent('prapesan:cart', { cancelable: true, detail: { source } }));
  if (!animated) setBadges(reply.cart.count);
  toast(reply);
}

/* ---------- Lembar varian: total ikut jumlah per ukuran ---------- */
function sheetSizes(sheet: Element) {
  return Object.fromEntries($$<HTMLInputElement>('input[data-size]', sheet).map((i) => [i.dataset.size!, parseInt(i.value, 10) || 0]));
}
function updateSheet() {
  const sheet = document.getElementById('s-varian');
  if (!sheet) return;
  let pcs = 0, total = 0;
  $$<HTMLInputElement>('input[data-size]', sheet).forEach((i) => { const q = parseInt(i.value, 10) || 0; pcs += q; total += q * +i.dataset.price!; });
  if (pcs >= 12) total -= pcs * 5000;
  $('[data-act="sheet-add"] span', sheet)!.textContent = pcs ? `Masukkan ${pcs} pcs ke keranjang · ${rp(total)}` : 'Pilih jumlah dulu';
  $('.alert span', sheet)!.textContent = pcs >= 12 ? 'Diskon jumlah ≥ 12 pcs (Rp 5.000/pcs) sudah tercapai!' : `Tambah ${12 - pcs} pcs lagi untuk diskon jumlah Rp 5.000/pcs.`;
}
document.getElementById('s-varian')?.addEventListener('change', updateSheet);
updateSheet();

document.addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement;
  // Keranjang: simpan jumlah baru, lalu pakai hitungan dari server
  const line = input.closest<HTMLElement>('article[data-url]');
  if (line) {
    send<CartReply & { price: string; variant: string }>('PATCH', line.dataset.url!, { qty: parseInt(input.value, 10) || 0 }).then((reply) => {
      $('.price', line)!.textContent = reply.price;
      $('[data-variant]', line)!.innerHTML = reply.variant;
      setSummary(reply.cart);
    }).catch((error) => { fail(error); refresh(); });
  }
  // Checkout: ongkir mengikuti kurir
  if (input.name === 'kirim') {
    $('[data-shipping]')!.textContent = rp(+input.dataset.cost!);
    $('[data-grand-total]')!.textContent = rp(+input.dataset.cost! + +$('[data-grand-total]')!.dataset.goods!);
  }
});

document.addEventListener('click', (e) => {
  const target = e.target as Element;
  const thumb = target.closest<HTMLElement>('.pdp button.pdp__img');
  if (thumb) {
    const main = $<HTMLImageElement>('.pdp > .stack > .pdp__img img')!;
    main.src = $<HTMLImageElement>('img', thumb)!.src;
    flash(main.parentElement);
    $$<HTMLElement>('.pdp button.pdp__img').forEach((x) => { x.style.outline = x === thumb ? '2px solid var(--primary)' : ''; x.style.outlineOffset = '2px'; });
  }
  const swatch = target.closest<HTMLElement>('[data-color]');
  if (swatch) {
    $$('[data-color]').forEach((s) => { const on = s.dataset.color === swatch.dataset.color; s.classList.toggle('is-active', on); });
    $$('[data-color-name]').forEach((n) => { n.textContent = swatch.dataset.color!; });
  }
});

register({
  'cart-add': (el) => {
    const size = $('main [data-chip-group] .chip.is-active')?.textContent?.trim();
    const qty = parseInt(el.closest('.row')?.querySelector<HTMLInputElement>('input')?.value || '1', 10) || 0;
    if (!size || qty < 1) { toast({ title: 'Isi jumlah dulu', tone: 'light' }); return; }
    addToCart(el, { [size]: qty }).catch(fail);
  },
  'sheet-add': (el) => {
    const sizes = sheetSizes(el.closest('dialog')!);
    if (!Object.values(sizes).some(Boolean)) { toast({ title: 'Pilih jumlah dulu', tone: 'light' }); return; }
    addToCart(el, sizes).then(() => location.assign(el.dataset.next!)).catch(fail);
  },
  'cart-remove': (el) => {
    const line = el.closest<HTMLElement>('article')!;
    line.classList.add('is-removing');
    send<CartReply & { undo: object }>('DELETE', line.dataset.url!).then(async (reply) => {
      toast({ title: reply.title, tone: 'light', action: 'Urungkan', duration: 6000, onAction: () => { send('POST', el.dataset.restore!, reply.undo).then(refresh).catch(fail); } });
      await refresh();
    }).catch((error) => { line.classList.remove('is-removing'); fail(error); });
  },
  checkout: (el) => {
    if (el.classList.contains('is-loading')) return;
    el.classList.add('is-loading');
    send('POST', el.dataset.url!, { kirim: $<HTMLInputElement>('input[name=kirim]:checked')?.value, catatan: $<HTMLTextAreaElement>('[name=catatan]')?.value })
      .then((reply) => location.assign(reply.redirect!)).catch((error) => { fail(error); el.classList.remove('is-loading'); });
  },
  'address-edit': (el) => {
    const a = JSON.parse(el.dataset.partner!);
    formDialog({
      title: 'Alamat pengiriman', submit: 'Simpan alamat',
      fields: [
        { name: 'phone', label: 'Nomor HP', type: 'tel', value: a.phone, required: true, half: true },
        { name: 'postal_code', label: 'Kode pos', value: a.postal_code, required: true, half: true },
        { name: 'address', label: 'Alamat lengkap', type: 'textarea', value: a.address, required: true },
        { name: 'city', label: 'Kota', value: a.city, required: true, half: true },
        { name: 'province', label: 'Provinsi', value: a.province, required: true, half: true },
      ],
      onSubmit: async (v) => { toast({ ...(await send('PATCH', el.dataset.url!, v)), tone: 'light' }); await refresh(); },
    });
  },
  'profile-edit': (el) => {
    const p = JSON.parse(el.dataset.partner!);
    formDialog({
      title: 'Profil reseller', submit: 'Simpan profil',
      fields: [
        { name: 'name', label: 'Nama toko', value: p.name, required: true },
        { name: 'owner_name', label: 'Nama pemilik', value: p.owner_name, required: true },
        { name: 'phone', label: 'Nomor WhatsApp', type: 'tel', value: p.phone, required: true },
      ],
      onSubmit: async (v) => { toast({ ...(await send('PATCH', el.dataset.url!, v)), tone: 'light' }); await refresh(); },
    });
  },
  'print-receipt': (el) => {
    const { number, name, purpose, method, amount, date } = Object.fromEntries(Object.entries(el.dataset).map(([k, v]) => [k, esc(v!)]));
    printPreview(`Kuitansi ${number}`, `<div class="row">${brandHtml()}<div style="text-align:right"><h2>KUITANSI</h2><div class="muted">${number}</div></div></div>
      <div style="margin:28px 0;padding:18px;border:1px solid #E3E9F2;border-radius:12px"><div class="row"><span class="muted">Diterima dari</span><b>${name}</b></div><div class="row"><span class="muted">Untuk</span><b>${purpose}</b></div><div class="row"><span class="muted">Metode</span><b>${method}</b></div><div class="row" style="margin-top:12px"><span class="muted">Jumlah</span><span class="total">${amount}</span></div></div>
      <div class="row"><span class="pill">LUNAS</span><span class="muted">Pekanbaru, ${date} · dicatat otomatis oleh Prapesan</span></div>`);
  },
  'download-qr': (el) => {
    const svg = el.closest('[role=tabpanel], .card, section')?.querySelector('svg:not(.ic)');
    if (!svg) return;
    const copy = svg.cloneNode(true) as SVGElement;
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const name = `qris-${el.dataset.number}.svg`;
    download(name, copy.outerHTML, 'image/svg+xml');
    toast({ title: 'QR diunduh', desc: name, tone: 'light' });
  },
});
