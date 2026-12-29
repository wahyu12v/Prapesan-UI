// Pesanan: buat pesanan manual, label kirim, pilih sesi, detail (konfirmasi/tolak DP, invoice), dashboard.
import { $, $$, bump, flash, num, rp, toast } from '@/lib/ui';
import { register } from './actions';
import { MITRA, PRODUCTS, fillRow, levels, setBadge } from './data';
import { barcodeSvg, brandHtml, printPreview } from './files';
import { formDialog, h, showDialog } from './modal';
import { get, nextNo, nowLabel, set, update } from './store';

export type Order = { no: string; mitra: string; level: string; qty: number; total: number; status: string; date: string };
export const orders = () => get<Order[]>('orders', []);

const rowData = (o: Order) => ({ no: o.no, mitra: `${o.mitra}|${o.level}`, qty: String(o.qty), total: rp(o.total), status: o.status, tanggal: o.date });

/** Tambahkan pesanan tersimpan ke tabel mana pun yang berkolom "No. pesanan" (halaman Pesanan & Beranda). */
function renderInto(table: HTMLTableElement, list: Order[], animate = false) {
  const tpl = $<HTMLTableRowElement>('tbody tr:not([data-demo])', table);
  if (!tpl) return;
  list.forEach((o) => {
    const tr = fillRow(tpl.cloneNode(true) as HTMLTableRowElement, rowData(o), table);
    tr.dataset.demo = o.no;
    tpl.parentElement!.prepend(tr);
    if (animate) flash(tr);
  });
}

function syncCounts() {
  const added = orders();
  $$('main [data-tabs] [role=tab]').forEach((t) => {
    const c = $('.count', t);
    if (!c) return;
    c.dataset.base ??= c.textContent!;
    const label = t.textContent!.replace(c.textContent!, '').trim().toLowerCase();
    const extra = label === 'semua' ? added.length : added.filter((o) => o.status.toLowerCase() === label).length;
    c.textContent = String(+c.dataset.base + extra);
  });
  const counter = $$('main span').find((s) => /dari 248$/.test(s.textContent || ''));
  if (counter) counter.textContent = counter.textContent!.replace(/dari \d+$/, `dari ${248 + added.length}`);
}

/** Lencana jumlah pesanan di sidebar (semua halaman dashboard). */
export function syncNavBadge() {
  const c = $('.nav-item[href="/app/pesanan"] .count');
  if (c) c.textContent = String(12 + orders().filter((o) => o.status !== 'Lunas').length);
}

function newOrder() {
  const lv = levels();
  formDialog({
    title: 'Pesanan manual', desc: 'Untuk pesanan yang masuk lewat chat. Tagihan DP dibuat otomatis.',
    fields: [
      { name: 'mitra', label: 'Mitra', type: 'select', options: MITRA.map(([n, l]) => `${n} · ${l}`) },
      { name: 'produk', label: 'Produk', type: 'select', options: PRODUCTS.slice(0, 4).map((p) => `${p.name} · ${rp(p.price)}`) },
      { name: 'qty', label: 'Jumlah', type: 'number', value: 12, required: true, suffix: 'pcs', half: true },
      { name: 'status', label: 'Status pembayaran', type: 'select', options: ['Menunggu DP', 'DP lunas', 'Lunas'], half: true },
      { name: 'catatan', label: 'Catatan', type: 'textarea', placeholder: 'Contoh: warna Sage semua, kirim JNE' },
    ],
    submit: 'Buat pesanan',
    onSubmit: (v) => {
      const qty = parseInt(v.qty, 10);
      if (!qty || qty < 1) return 'Jumlah minimal 1 pcs.';
      const [mitra, level] = v.mitra.split(' · ');
      const p = PRODUCTS.find((x) => v.produk.startsWith(x.name))!;
      const cut = lv.find((l) => l.name === level)?.cut ?? 0;
      const total = (p.price - cut - (qty >= 12 ? 5000 : 0)) * qty;
      const o: Order = { no: `PO-2B-${String(nextNo('po', 253)).padStart(4, '0')}`, mitra, level, qty, total, status: v.status, date: nowLabel() };
      update<Order[]>('orders', [], (l) => [...l, o]);
      const table = $<HTMLTableElement>('#ps-p0 table');
      if (table) renderInto(table, [o], true);
      syncCounts(); syncNavBadge(); bump($('.nav-item[href="/app/pesanan"] .count'));
      toast({ title: `Pesanan ${o.no} dibuat`, desc: `${mitra} · ${qty} pcs · ${rp(total)}` });
    },
  });
}

function printLabels() {
  const rows = $$<HTMLTableRowElement>('#ps-p0 tbody tr').filter((tr) => !tr.hidden && $<HTMLInputElement>('input[type=checkbox]', tr)?.checked);
  if (!rows.length) { toast({ title: 'Pilih pesanan dulu', desc: 'Centang pesanan yang ingin dicetak labelnya.', tone: 'light' }); return; }
  const labels = rows.map((tr) => {
    const no = $('a', tr)?.textContent?.trim() || '';
    const mitra = $('.cell-user__meta .semibold', tr)?.textContent?.trim() || '';
    const level = $('.cell-user__meta .xs', tr)?.textContent?.trim() || '';
    const qty = tr.cells[3]?.textContent?.trim() || '';
    return `<div class="label"><div class="row">${brandHtml()}<b>${no}</b></div><p class="muted" style="margin:10px 0 2px">Kepada</p><h3>${mitra}</h3><p class="muted" style="margin:0 0 8px">${level} · ${qty} pcs · JNE Reguler</p>${barcodeSvg(no)}<p style="margin:4px 0 0;font:600 11px monospace;letter-spacing:.2em">${no.replace(/-/g, '')}</p><p class="muted" style="margin:8px 0 0;font-size:11px">Pengirim: Nurra Label · 0812 3456 7890 · Pekanbaru</p></div>`;
  });
  printPreview(`Label kirim (${rows.length})`, `<div class="labels">${labels.join('')}</div>`);
}

function chooseSession(btn: HTMLElement) {
  const opts = ['Lebaran Batch 2', 'Lebaran Batch 1', 'Khimar Januari', 'Semua sesi'];
  const current = btn.textContent!.replace('Sesi:', '').trim();
  const list = h('div', { class: 'stack gap-2' });
  opts.forEach((o) => list.append(h('label', { class: 'option-card row gap-3', style: 'flex-direction:row;align-items:center' }, h('input', { type: 'radio', name: 'sesi', value: o, checked: o === current }), h('span', { class: 'semibold', text: o }))));
  showDialog({
    title: 'Pilih sesi PO', size: 'sm', body: list,
    actions: [{ label: 'Batal', kind: 'secondary' }, { label: 'Tampilkan', onClick: () => {
      const v = $<HTMLInputElement>('input:checked', list)?.value || current;
      $('span', btn)!.textContent = `Sesi: ${v}`;
      const tbody = $('#ps-p0 tbody');
      if (tbody && v !== current) { const rows = $$('tr', tbody); rows.slice(0, 3).forEach((r) => tbody.append(r)); flash(tbody); }
      toast({ title: `Menampilkan ${v}`, tone: 'light', duration: 2500 });
    } }],
  });
}

/* ---------- Detail pesanan ---------- */
const DETAIL = 'detail:PO-2B-0246';
const CONFIRM_TOP = 'main .page-head [data-loading="DP dikonfirmasi"]';
/** Status PO-2B-0246 di tabel Pesanan & Beranda mengikuti hasil konfirmasi di halaman detail. */
function syncDetailRow() {
  const state = get(DETAIL, '');
  if (!state) return;
  $$<HTMLTableRowElement>('main tbody tr').filter((tr) => /PO-2B-0246/.test(tr.textContent || ''))
    .forEach((tr) => setBadge($('.badge', tr), state === 'lunas' ? 'DP lunas' : 'Ditolak'));
}
function applyDetail(state: string) {
  const card = $$('main section.card').find((s) => /Bukti transfer DP/.test(s.textContent || ''));
  if (!card) return;
  const badge = $('.card__head .badge', card);
  const actions = $('.row.gap-3.mt-2', card);
  const steps = $$('.timeline__item');
  const head = $('.page-head .badge');
  const topBtn = $(CONFIRM_TOP);
  if (state && topBtn) topBtn.style.display = 'none';
  if (state === 'lunas') {
    setBadge(badge, 'DP lunas'); setBadge(head, 'DP lunas');
    steps[1]?.classList.replace('is-current', 'is-done');
    if (steps[2]) { steps[2].className = 'timeline__item is-done'; $('.xs', steps[2])!.textContent = get('detail:time', nowLabel()); }
    if (steps[3]) steps[3].className = 'timeline__item is-current';
    actions?.replaceWith(h('div', { class: 'alert alert--success', text: 'DP dikonfirmasi. Mitra sudah menerima notifikasi WhatsApp.' }));
  } else if (state === 'ditolak') {
    setBadge(badge, 'Ditolak'); setBadge(head, 'Ditolak');
    actions?.replaceWith(h('div', { class: 'alert alert--danger', text: `Bukti ditolak: ${get('detail:reason', 'nominal tidak sesuai')}. Mitra diminta mengunggah ulang.` }));
  }
}

function rejectProof() {
  formDialog({
    title: 'Tolak bukti transfer', desc: 'Mitra akan diminta mengunggah ulang lewat WhatsApp.', danger: true, submit: 'Tolak bukti',
    fields: [
      { name: 'alasan', label: 'Alasan', type: 'select', options: ['Nominal tidak sesuai', 'Bukti tidak terbaca', 'Rekening tujuan salah', 'Transfer belum masuk'] },
      { name: 'pesan', label: 'Pesan untuk mitra', type: 'textarea', value: 'Mohon unggah ulang bukti transfer DP ya, Kak. Terima kasih.' },
    ],
    onSubmit: (v) => { set(DETAIL, 'ditolak'); set('detail:reason', v.alasan.toLowerCase()); applyDetail('ditolak'); toast({ title: 'Bukti ditolak', desc: 'Toko Zahwa diberi tahu lewat WhatsApp', tone: 'light' }); },
  });
}

function printInvoice() {
  const no = $('main h1')?.textContent?.trim() || 'PO';
  const items = $$<HTMLTableRowElement>('main table tbody tr').map((tr) => `<tr><td>${$('.semibold', tr)?.textContent}</td><td class="muted">${tr.cells[1].textContent}</td><td class="r">${tr.cells[2].textContent}</td><td class="r">${tr.cells[3].textContent}</td><td class="r">${tr.cells[4].textContent}</td></tr>`).join('');
  const kv = $$('main section.card')[0].querySelectorAll('.card__foot .kv');
  const sums = [...kv].map((k) => `<div class="row" style="padding:4px 0"><span class="muted">${k.children[0].textContent}</span><b>${k.children[1].textContent}</b></div>`).join('');
  printPreview(`Invoice ${no}`, `<div class="row" style="align-items:flex-start">${brandHtml()}<div style="text-align:right"><h2>INVOICE</h2><div class="muted">INV-0390 · ${no}</div><div class="muted">Tanggal 8 Mar 2027</div></div></div>
    <div class="row" style="margin:24px 0"><div><div class="muted">Ditagihkan ke</div><b>Toko Zahwa</b><div class="muted">Jl. Gatot Subroto No. 88, Medan 20112</div></div><div style="text-align:right"><div class="muted">Pembayaran</div><b>BCA 123-456-7890</b><div class="muted">a.n. Nurra Label</div></div></div>
    <table><thead><tr><th>Produk</th><th>Varian</th><th class="r">Qty</th><th class="r">Harga</th><th class="r">Subtotal</th></tr></thead><tbody>${items}</tbody></table>
    <div style="margin:16px 0 0 auto;max-width:320px">${sums}</div><p class="muted" style="margin-top:32px">DP 50% dibayar sebelum produksi, pelunasan H-3 sebelum barang ready. Terima kasih sudah order di Nurra Label.</p>`);
}

register({
  'order-new': newOrder,
  'print-labels': printLabels,
  'session-menu': (el) => chooseSession(el),
  'order-reject': rejectProof,
  'print-invoice': printInvoice,
});

export function bindOrders(path: string, signal: AbortSignal) {
  syncNavBadge();
  if (path === '/app/pesanan' || path === '/app') syncDetailRow();
  if (path === '/app/pesanan') {
    const t = $<HTMLTableElement>('#ps-p0 table');
    if (t) renderInto(t, orders());
    syncCounts();
  }
  if (path === '/app') {
    const t = $$<HTMLTableElement>('main table').find((x) => /no\. pesanan/i.test(x.tHead?.textContent || ''));
    if (t) renderInto(t, orders().slice(-3));
  }
  if (path === '/app/pesanan-detail') {
    applyDetail(get(DETAIL, ''));
    $$(`main [data-loading="Lunas"], ${CONFIRM_TOP}`).forEach((b) => b.addEventListener('prapesan:done', () => {
      set(DETAIL, 'lunas'); set('detail:time', nowLabel());
      setTimeout(() => { applyDetail('lunas'); toast({ title: 'DP Rp 12.150.000 dikonfirmasi', desc: 'Pesanan masuk rekap produksi' }); }, 900);
    }, { signal }));
  }
}
