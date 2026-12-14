// Katalog: level harga (tambah/ubah), hapus/arsip produk, varian produk, produk dalam sesi PO, rekap.
import { $, $$, flash, rp, toast } from '@/lib/ui';
import { register, removeWithUndo } from './actions';
import { levels, setBadge, type Level } from './data';
import { formDialog, h } from './modal';
import { get, set, update } from './store';

/* ---------- Level harga ---------- */
const sortLv = (l: Level[]) => [...l].sort((a, b) => b.cut - a.cut);
let rowTpl: HTMLTableRowElement | null = null;
let prevTpl: HTMLElement | null = null;

function renderLevels() {
  const tbody = $('main table tbody');
  if (!tbody || !rowTpl) return;
  const list = sortLv(levels());
  tbody.replaceChildren(...list.map((l, i) => {
    const tr = rowTpl!.cloneNode(true) as HTMLTableRowElement;
    $('.semibold', tr)!.textContent = l.name;
    $('.icon-box', tr)!.classList.toggle('icon-box--accent', i < 2);
    tr.cells[1].textContent = l.cut ? `− ${rp(l.cut)}` : 'Harga eceran';
    tr.cells[2].textContent = l.min ? `min. ${l.min} pcs / PO` : 'tanpa minimal';
    tr.cells[3].textContent = String(l.mitra);
    const b = $('button', tr)!;
    b.setAttribute('aria-label', `Edit ${l.name}`);
    b.dataset.act = 'level-edit'; b.dataset.name = l.name;
    return tr;
  }));
  // pratinjau harga (eceran Gamis Alesha Rp 239.000)
  const box = $$('main section.card').find((s) => /Pratinjau harga/.test(s.textContent || ''));
  const body = box && $('.card__body', box);
  if (body && prevTpl) {
    $$('.card--flat', body).forEach((x) => x.remove());
    const alert = $('.alert', body);
    [...list].reverse().forEach((l) => {
      const row = prevTpl!.cloneNode(true) as HTMLElement;
      row.children[0].textContent = l.cut ? l.name : 'Eceran';
      row.children[1].textContent = rp(239000 - l.cut);
      row.style.cssText = l.name === 'Reseller' ? 'padding:12px 14px;background:var(--c-yellow-soft);border-color:#F5D565' : 'padding:12px 14px';
      body.insertBefore(row, alert);
    });
  }
}

function levelForm(name?: string) {
  const cur = levels().find((l) => l.name === name);
  formDialog({
    title: cur ? `Ubah level ${cur.name}` : 'Tambah level harga', desc: 'Harga level dihitung otomatis dari harga eceran setiap produk.',
    submit: cur ? 'Simpan perubahan' : 'Tambah level',
    fields: [
      { name: 'name', label: 'Nama level', value: cur?.name, required: true, placeholder: 'Contoh: Sub-agen' },
      { name: 'cut', label: 'Potongan dari eceran', type: 'rp', value: cur?.cut ?? '', required: true, half: true, hint: 'Isi 0 untuk harga eceran' },
      { name: 'min', label: 'Minimal pembelian', type: 'number', value: cur?.min ?? '', half: true, suffix: 'pcs / PO', hint: 'Kosongkan bila tanpa minimal' },
    ],
    onSubmit: (v) => {
      const cut = parseInt(v.cut.replace(/\D/g, ''), 10) || 0;
      const lv: Level = { name: v.name, cut, min: parseInt(v.min, 10) || 0, mitra: cur?.mitra ?? 0 };
      const others = levels().filter((l) => l.name !== cur?.name);
      if (others.some((l) => l.name.toLowerCase() === lv.name.toLowerCase())) return `Level "${lv.name}" sudah ada.`;
      if (cut >= 239000) return 'Potongan terlalu besar dibanding harga eceran.';
      set('levels', [...others, lv]);
      renderLevels();
      flash($$('main tbody tr').find((tr) => $('.semibold', tr)?.textContent === lv.name) || null);
      toast({ title: cur ? `Level ${lv.name} diperbarui` : `Level ${lv.name} ditambahkan`, desc: `Harga Gamis Alesha jadi ${rp(239000 - cut)}` });
    },
  });
}

/* ---------- Produk: hapus / arsip ---------- */
let prodRow: HTMLTableRowElement | null = null;
const prodName = (tr: Element) => $('.cell-user__meta .semibold', tr)?.textContent?.trim() || '';

/* ---------- Produk dalam sesi PO ---------- */
function sessionRowMenu(el: HTMLElement) {
  const tr = el.closest('tr')!;
  const name = $('.cell-user__meta .semibold', tr)?.textContent?.trim() || 'Produk';
  const cell = tr.cells[1];
  const [filled, quota] = (cell.textContent || '0 / 0').split('/').map((x) => parseInt(x, 10) || 0);
  formDialog({
    title: name, desc: `${filled} dari ${quota} pcs sudah dipesan.`, submit: 'Simpan',
    fields: [
      { name: 'quota', label: 'Kuota', type: 'number', value: quota, required: true, suffix: 'pcs' },
      { name: 'aksi', label: 'Status di sesi ini', type: 'select', options: ['Tetap dijual', 'Jeda pemesanan', 'Hapus dari sesi'] },
    ],
    onSubmit: (v) => {
      const q = parseInt(v.quota, 10);
      if (q < filled) return `Kuota tidak boleh di bawah ${filled} pcs yang sudah dipesan.`;
      if (v.aksi === 'Hapus dari sesi') { removeWithUndo(tr, `${name} dihapus dari sesi`); return; }
      cell.textContent = `${filled} / ${q}`;
      const pct = q ? (filled / q) * 100 : 0;
      const bar = $<HTMLElement>('.progress__bar', tr); if (bar) bar.style.width = `${pct}%`;
      tr.classList.toggle('is-paused', v.aksi === 'Jeda pemesanan');
      flash(tr);
      toast({ title: v.aksi === 'Jeda pemesanan' ? `${name} dijeda` : 'Kuota diperbarui', desc: `${filled} / ${q} pcs`, tone: 'light' });
    },
  });
}

/* ---------- Rekap per produk (angka contoh deterministik) ---------- */
function rekapFor(name: string) {
  const table = $('main table');
  if (!table) return;
  let seed = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const rows = $$<HTMLTableRowElement>('tbody tr', table);
  const totalRow = rows.at(-1)!;
  const sums = [0, 0, 0, 0, 0];
  rows.slice(0, -1).forEach((tr) => {
    let t = 0;
    for (let i = 1; i <= 4; i++) { const v = Math.round(6 + rnd() * 40); tr.cells[i].textContent = String(v); sums[i - 1] += v; t += v; }
    tr.cells[5].textContent = String(t); sums[4] += t;
  });
  sums.forEach((s, i) => { totalRow.cells[i + 1].textContent = String(s); });
  flash(table);
  toast({ title: `Rekap ${name}`, desc: `${sums[4]} pcs dari pesanan DP lunas`, tone: 'light', duration: 2200 });
}

register({
  'level-add': () => levelForm(),
  'level-edit': (el) => levelForm(el.dataset.name),
  'product-delete': () => {
    if (!prodRow) return;
    const name = prodName(prodRow);
    removeWithUndo(prodRow, `${name} dihapus`,
      () => update<string[]>('products:deleted', [], (l) => [...l, name]),
      () => update<string[]>('products:deleted', [], (l) => l.filter((x) => x !== name)));
  },
  'product-archive': () => {
    if (!prodRow) return;
    setBadge($('.badge', prodRow), 'Diarsipkan');
    prodRow.classList.add('is-archived');
    update<string[]>('products:archived', [], (l) => [...l, prodName(prodRow!)]);
    toast({ title: `${prodName(prodRow)} diarsipkan`, desc: 'Tidak tampil di katalog mitra', tone: 'light' });
  },
  'session-row': (el) => sessionRowMenu(el),
});

export function bindCatalog(path: string, signal: AbortSignal) {
  if (path === '/app/level-harga') {
    rowTpl = $<HTMLTableRowElement>('main table tbody tr');
    const box = $$('main section.card').find((s) => /Pratinjau harga/.test(s.textContent || ''));
    prevTpl = (box && $$('.card--flat', box).find((x) => !x.getAttribute('style')?.includes('yellow'))) || null;
    renderLevels();
  }
  if (path === '/app/produk') {
    const del = get<string[]>('products:deleted', []), arc = get<string[]>('products:archived', []);
    $$('main tbody tr').forEach((tr) => {
      if (del.includes(prodName(tr))) tr.remove();
      else if (arc.includes(prodName(tr))) { setBadge($('.badge', tr), 'Diarsipkan'); tr.classList.add('is-archived'); }
    });
    document.addEventListener('click', (e) => {
      const b = (e.target as Element).closest('[data-open="m-hapus"]');
      if (!b) return;
      prodRow = b.closest('tr');
      b.closest('details')?.removeAttribute('open');
      const t = document.getElementById('m-hapus-title');
      if (t && prodRow) t.textContent = `Hapus “${prodName(prodRow)}”?`;
    }, { capture: true, signal });
  }
  if (path === '/app/produk-form') {
    // chip varian: klik untuk melepas, tombol "Tambah" untuk menambah
    $$('main .chips').forEach((chips) => chips.addEventListener('click', (e) => {
      const t = e.target as Element;
      const chip = t.closest('span.chip');
      if (chip) { removeWithUndo(chip as HTMLElement, `${chip.textContent!.trim()} dilepas`); return; }
      const add = t.closest('button.chip');
      if (!add) return;
      const kind = chips.closest('.field')?.querySelector('.label')?.textContent?.trim() || 'Varian';
      formDialog({
        title: `Tambah ${kind.toLowerCase()}`, size: 'sm', submit: 'Tambah',
        fields: [{ name: 'v', label: kind, required: true, placeholder: kind === 'Warna' ? 'Contoh: Maroon' : 'Contoh: XXL' }],
        onSubmit: (v) => {
          const c = h('span', { class: 'chip is-active', text: `${v.v} ` });
          c.insertAdjacentHTML('beforeend', '<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>');
          add.before(c); flash(c);
          toast({ title: `${kind} ${v.v} ditambahkan`, desc: 'Stok & harga varian mengikuti produk', tone: 'light' });
        },
      });
    }, { signal }));
  }
  if (path === '/app/rekap') {
    const g = $('main [data-chip-group]');
    g?.addEventListener('click', (e) => { const c = (e.target as Element).closest('.chip'); if (c) rekapFor(c.textContent!.trim()); }, { signal });
  }
}
