// Sesi PO: produk & kuota di detail sesi, tutup PO, susun sesi baru, sesi baru muncul di daftar.
import { $, $$, flash, rp, toast } from '@/lib/ui';
import { register } from './actions';
import { PRODUCTS, productImg, setBadge } from './data';
import { formDialog, h, showDialog } from './modal';
import { get, set, update } from './store';

type SessionProduct = { name: string; quota: number };
type NewSession = { name: string; code: string; quota: number };

const names = (scope: ParentNode) => $$('main tbody .cell-user__meta .semibold', scope).map((x) => x.textContent!.trim());

/** Baris produk baru di tabel "Produk & kuota" (detail sesi). */
function addDetailRow(p: SessionProduct) {
  const tbody = $('main table tbody');
  const tpl = tbody?.lastElementChild as HTMLTableRowElement | null;
  const prod = PRODUCTS.find((x) => x.name === p.name);
  if (!tpl || !prod) return;
  const tr = tpl.cloneNode(true) as HTMLTableRowElement;
  const img = $<HTMLImageElement>('img', tr)!; img.src = productImg(prod); img.alt = prod.name;
  $('.cell-user__meta .semibold', tr)!.textContent = prod.name;
  $('.cell-user__meta .xs', tr)!.textContent = prod.meta;
  tr.cells[1].textContent = `0 / ${p.quota}`;
  $<HTMLElement>('.progress__bar', tr)!.style.width = '0%';
  $('.progress', tr)?.setAttribute('aria-valuenow', '0');
  tr.cells[3].textContent = rp(0);
  tbody!.append(tr);
  return tr;
}

function addProductToSession() {
  const options = PRODUCTS.filter((p) => !names(document).includes(p.name)).map((p) => p.name);
  if (!options.length) { toast({ title: 'Semua produk sudah ada di sesi ini', tone: 'light' }); return; }
  formDialog({
    title: 'Tambah produk ke sesi', desc: 'Mitra langsung bisa memesan produk ini dari link PO.', submit: 'Tambah ke sesi',
    fields: [
      { name: 'name', label: 'Produk', type: 'select', options },
      { name: 'quota', label: 'Kuota', type: 'number', value: 200, required: true, suffix: 'pcs' },
    ],
    onSubmit: (v) => {
      const p = { name: v.name, quota: parseInt(v.quota, 10) || 0 };
      if (p.quota < 1) return 'Kuota minimal 1 pcs.';
      update<SessionProduct[]>('session:products', [], (l) => [...l, p]);
      flash(addDetailRow(p) || null);
      toast({ title: `${p.name} ditambahkan`, desc: `Kuota ${p.quota} pcs` });
    },
  });
}

function closeSession(apply = false) {
  setBadge($('.page-head .badge'), 'Ditutup');
  const btn = $<HTMLButtonElement>('main [data-open="m-tutup-po"], .page-head [data-open="m-tutup-po"]');
  if (btn) { btn.disabled = true; btn.removeAttribute('data-open'); $('span', btn)!.textContent = 'PO ditutup'; }
  if (!apply) { set('session:closed', true); toast({ title: 'PO Lebaran · Batch 2 ditutup', desc: 'Link pemesanan dinonaktifkan, rekap produksi dikunci' }); }
}

/* ---------- Sesi baru ---------- */
function pickProducts() {
  const have = names(document);
  const list = h('div', { class: 'stack gap-2' });
  PRODUCTS.forEach((p) => list.append(h('label', { class: 'option-card row gap-3', style: 'flex-direction:row;align-items:center' },
    h('input', { type: 'checkbox', value: p.name, checked: have.includes(p.name), disabled: have.includes(p.name) }),
    h('img', { class: 'thumb', src: productImg(p), alt: '', width: 40, height: 40 }),
    h('span', { class: 'stack grow' }, h('span', { class: 'semibold small', text: p.name }), h('span', { class: 'xs subtle', text: `${p.meta} · ${rp(p.price)}` })))));
  showDialog({
    title: 'Pilih produk', desc: 'Centang produk yang dijual di sesi ini.', body: list,
    actions: [{ label: 'Batal', kind: 'secondary' }, { label: 'Tambahkan', onClick: () => {
      const picked = $$<HTMLInputElement>('input:checked:not(:disabled)', list).map((i) => i.value);
      const tbody = $('main table tbody');
      const tpl = tbody?.firstElementChild as HTMLTableRowElement | null;
      if (!tpl) return;
      picked.forEach((n) => {
        const p = PRODUCTS.find((x) => x.name === n)!;
        const tr = tpl.cloneNode(true) as HTMLTableRowElement;
        const img = $<HTMLImageElement>('img', tr)!; img.src = productImg(p); img.alt = p.name;
        $('.cell-user__meta .semibold', tr)!.textContent = p.name;
        $('.cell-user__meta .xs', tr)!.textContent = p.meta;
        const q = $<HTMLInputElement>('input', tr); if (q) q.value = '100';
        const del = $('[data-act="remove"]', tr); del?.setAttribute('aria-label', `Hapus ${p.name}`);
        tbody!.append(tr); flash(tr);
      });
      if (picked.length) toast({ title: `${picked.length} produk ditambahkan`, tone: 'light' });
    } }],
  });
}

register({
  'session-add-product': addProductToSession,
  'session-close': () => closeSession(),
  'session-pick': pickProducts,
});

export function bindSessions(path: string, signal: AbortSignal) {
  if (path === '/app/sesi-po-detail') {
    get<SessionProduct[]>('session:products', []).forEach(addDetailRow);
    if (get('session:closed', false)) closeSession(true);
  }
  if (path === '/app/sesi-po-baru') {
    $$('main [data-loading][data-href="/app/sesi-po"]').forEach((b) => b.addEventListener('prapesan:done', () => {
      const name = $<HTMLInputElement>('main input[type=text]')?.value.trim() || 'Sesi baru';
      const code = $$<HTMLInputElement>('main input[type=text]')[1]?.value.trim() || 'sesi-baru';
      const quota = $$<HTMLInputElement>('main tbody input').reduce((a, i) => a + (parseInt(i.value, 10) || 0), 0);
      update<NewSession[]>('sessions:new', [], (l) => [{ name, code, quota }, ...l.filter((s) => s.name !== name)]);
    }, { signal }));
  }
  if (path === '/app/sesi-po') {
    const grid = $('#sesi-p0');
    const tpl = grid?.firstElementChild as HTMLElement | null;
    if (!grid || !tpl) return;
    get<NewSession[]>('sessions:new', []).slice().reverse().forEach((s) => {
      const card = tpl.cloneNode(true) as HTMLElement;
      card.setAttribute('href', '/app/sesi-po-detail');
      setBadge($('.badge', card), 'Terjadwal');
      $('.badge', card)!.className = 'badge badge--info';
      const date = $('.xs.subtle.row', card); if (date) date.lastChild!.textContent = ' Mulai 15 Mar';
      $('h2', card)!.textContent = s.name;
      $('.mono', card)!.textContent = `/po/${s.code}`;
      $<HTMLElement>('.progress__bar', card)!.style.width = '0%';
      const nums = $$('.num', card);
      if (nums[0]) nums[0].textContent = `0 / ${s.quota.toLocaleString('id-ID')} pcs`;
      if (nums[1]) nums[1].textContent = '0%';
      if (nums[2]) nums[2].textContent = 'Rp 0';
      if (nums[3]) nums[3].textContent = '0';
      grid.prepend(card);
    });
  }
}
