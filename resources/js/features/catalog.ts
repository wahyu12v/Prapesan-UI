// Katalog: level harga, hapus/arsip produk, formulir produk, dan produk di dalam sesi PO.
import { $, $$, flash, rp, toast } from '../lib/ui';
import { formDialog, h } from '../lib/dialog';
import { send } from '../lib/http';
import { refresh } from '../lib/live';
import { fail, register, removeWithUndo } from './actions';

/* ---------- Level harga ---------- */
function levelForm(el: HTMLElement) {
  const { url, name, discount, min } = el.dataset as Record<string, string | undefined>;
  formDialog({
    title: name ? `Ubah level ${name}` : 'Tambah level harga', desc: 'Harga level dihitung otomatis dari harga eceran setiap produk.',
    submit: name ? 'Simpan perubahan' : 'Tambah level',
    fields: [
      { name: 'name', label: 'Nama level', value: name, required: true, placeholder: 'Contoh: Sub-agen' },
      { name: 'cut', label: 'Potongan dari eceran', type: 'rp', value: discount ?? '', required: true, half: true, hint: 'Isi 0 untuk harga eceran' },
      { name: 'min', label: 'Minimal pembelian', type: 'number', min: 0, value: min ?? '', half: true, suffix: 'pcs / PO', hint: 'Kosongkan bila tanpa minimal' },
    ],
    onSubmit: async (v) => {
      toast(await send(name ? 'PUT' : 'POST', url!, { name: v.name, discount: parseInt(v.cut.replace(/\D/g, ''), 10) || 0, min_qty: parseInt(v.min, 10) || 0 }));
      await refresh();
    },
  });
}

/* ---------- Produk: hapus / arsip ---------- */
let productRow: HTMLElement | null = null;
document.addEventListener('click', (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-open="m-hapus"]');
  if (!button) return;
  productRow = button;
  button.closest('details')?.removeAttribute('open');
  $('#m-hapus-title')!.textContent = `Hapus “${button.dataset.name}”?`;
  $('#m-hapus-info')!.textContent = button.dataset.info!;
}, true);

/* ---------- Formulir produk ---------- */
const X = '<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
const chipValues = (kind: string) => $$(`[data-chips="${kind}"] span.chip`).map((c) => c.textContent!.trim());

/** Baris harga mengikuti daftar ukuran; harga yang sudah diisi dipertahankan. */
function syncPriceRows() {
  const tbody = $('[data-price-rows]');
  if (!tbody) return;
  const rows = $$<HTMLTableRowElement>('tr', tbody);
  const template = rows[0];
  const kept = new Map(rows.map((r) => [r.dataset.size, r]));
  const sizes = chipValues('sizes');
  if (!sizes.length) return;
  tbody.replaceChildren(...sizes.map((size) => {
    const existing = kept.get(size);
    if (existing) return existing;
    const row = template.cloneNode(true) as HTMLTableRowElement;
    row.dataset.size = size;
    $('.semibold', row)!.textContent = size;
    $('input', row)!.setAttribute('aria-label', `Harga eceran ${size}`);
    return row;
  }));
  recalcPrices();
}

function recalcPrices() {
  const inputs = $$<HTMLInputElement>('[data-price-rows] input').map((i) => parseInt(i.value.replace(/\D/g, ''), 10) || 0).filter(Boolean);
  // Produk baru: potongan level sebanding dengan harga termurah, sama seperti perhitungan server
  const factor = +($('[data-price-rows]')!.dataset.factor || Math.min(1.25, Math.min(...inputs) / 239000));
  $$<HTMLTableRowElement>('[data-price-rows] tr').forEach((row) => {
    const price = parseInt($<HTMLInputElement>('input', row)!.value.replace(/\D/g, ''), 10) || 0;
    $$('[data-discount]', row).forEach((cell) => { cell.textContent = price ? rp(Math.max(0, price - Math.round((+cell.dataset.discount! * factor) / 1000) * 1000)) : '—'; });
  });
}

document.addEventListener('click', (e) => {
  const target = e.target as Element;
  const chips = target.closest<HTMLElement>('[data-chips]');
  if (!chips) return;
  const chip = target.closest<HTMLElement>('span.chip');
  if (chip) {
    if (chips.dataset.chips === 'sizes' && chipValues('sizes').length === 1) { toast({ title: 'Minimal satu ukuran', tone: 'light' }); return; }
    removeWithUndo(chip, `${chip.textContent!.trim()} dilepas`, syncPriceRows);
    return;
  }
  const add = target.closest('button.chip');
  if (!add) return;
  const isColor = chips.dataset.chips === 'colors';
  const kind = isColor ? 'Warna' : 'Ukuran';
  formDialog({
    title: `Tambah ${kind.toLowerCase()}`, size: 'sm', submit: 'Tambah',
    fields: [{ name: 'v', label: kind, required: true, placeholder: isColor ? 'Contoh: Maroon' : 'Contoh: XXL' }],
    onSubmit: ({ v }) => {
      if (chipValues(chips.dataset.chips!).some((x) => x.toLowerCase() === v.toLowerCase())) return `${kind} ${v} sudah ada.`;
      const el = h('span', { class: 'chip is-active', text: `${v} ` });
      el.insertAdjacentHTML('beforeend', X);
      add.before(el); flash(el);
      syncPriceRows();
    },
  });
});

document.addEventListener('input', (e) => {
  const input = (e.target as Element).closest<HTMLInputElement>('[data-price-rows] input');
  if (!input) return;
  const n = parseInt(input.value.replace(/\D/g, ''), 10);
  input.value = n ? n.toLocaleString('id-ID') : '';
  recalcPrices();
});

function saveProduct(el: HTMLElement) {
  if (el.classList.contains('is-loading')) return;
  const form = $('[data-product-form]')!;
  const value = (name: string) => $<HTMLInputElement>(`[name="${name}"]`, form)!.value.trim();
  const on = (name: string) => $<HTMLInputElement>(`[name="${name}"]`, form)!.checked;
  el.classList.add('is-loading');
  send(form.dataset.method as 'POST' | 'PUT', form.dataset.url!, {
    name: value('name'), category: value('category'), weight: parseInt(value('weight'), 10) || 0, description: value('description'),
    colors: chipValues('colors'), sizes: chipValues('sizes'),
    prices: Object.fromEntries($$<HTMLTableRowElement>('[data-price-rows] tr').map((r) => [r.dataset.size, parseInt($<HTMLInputElement>('input', r)!.value.replace(/\D/g, ''), 10) || null])),
    visible: on('visible'), is_orderable: on('is_orderable'), is_new: on('is_new'),
  }).then((reply) => {
    toast(reply);
    if (reply.redirect !== location.href) setTimeout(() => location.assign(reply.redirect!), 700);
  }).catch(fail).finally(() => el.classList.remove('is-loading'));
}

/* ---------- Produk dalam sesi PO ---------- */
function sessionRow(el: HTMLElement) {
  const { url, name, booked, quota, paused } = el.dataset as Record<string, string>;
  formDialog({
    title: name, desc: `${booked} dari ${quota} pcs sudah dipesan.`, submit: 'Simpan',
    fields: [
      { name: 'quota', label: 'Kuota', type: 'number', value: quota, required: true, suffix: 'pcs' },
      { name: 'aksi', label: 'Status di sesi ini', type: 'select', options: ['Tetap dijual', 'Jeda pemesanan', 'Hapus dari sesi'], value: paused ? 'Jeda pemesanan' : 'Tetap dijual' },
    ],
    onSubmit: async (v) => {
      const reply = v.aksi === 'Hapus dari sesi' ? await send('DELETE', url) : await send('PATCH', url, { quota: parseInt(v.quota, 10), is_paused: v.aksi === 'Jeda pemesanan' });
      toast({ ...reply, tone: 'light' });
      await refresh();
    },
  });
}

register({
  'level-add': levelForm,
  'level-edit': levelForm,
  'product-save': saveProduct,
  'product-delete': () => {
    const { url, restore } = productRow!.dataset as Record<string, string>;
    send('DELETE', url).then(async (reply) => {
      toast({ ...reply, tone: 'light', action: 'Urungkan', duration: 6000, onAction: () => { send('PATCH', restore).then(refresh).catch(fail); } });
      await refresh();
    }).catch(fail);
  },
  'product-archive': () => {
    send('PATCH', productRow!.dataset.archive!).then(async (reply) => { toast({ ...reply, tone: 'light' }); await refresh(); }).catch(fail);
  },
  'session-row': sessionRow,
});
