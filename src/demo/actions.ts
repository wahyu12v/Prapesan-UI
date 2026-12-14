// Aksi umum lewat atribut data-act="…" (didelegasikan dari document, berlaku di semua halaman).
import { $, $$, bump, flash, toast } from '@/lib/ui';
import { downloadCsv, slug, tableRows, today } from './files';
import { openFilter } from './lists';
import { h, showDialog } from './modal';

export type Handler = (el: HTMLElement, e: MouseEvent) => void;
const registry: Record<string, Handler> = {};
export const register = (acts: Record<string, Handler>) => Object.assign(registry, acts);

export const STORE_WA = '6281234567890';
export const wa = (text: string, phone = '') => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
const pageTitle = () => ($('main h1')?.textContent || document.title.split('·')[0]).trim();

/** Ekspor semua tabel yang terlihat di halaman (atau tabel target) menjadi CSV untuk Excel. */
function exportPage(el: HTMLElement) {
  const target = el.dataset.scope === 'card' ? el.closest('section, .card')?.querySelector<HTMLTableElement>('table') ?? null
    : el.dataset.target ? $<HTMLTableElement>(el.dataset.target) : null;
  const tables = target ? [target] : $$<HTMLTableElement>('main table').filter((t) => t.offsetParent !== null && !t.closest('dialog'));
  const name = el.dataset.file || `prapesan-${slug(pageTitle())}-${today()}`;
  let rows: string[][] = [];
  if (tables.length) {
    tables.forEach((t, i) => {
      const title = t.closest('section, .card')?.querySelector('h3, h2')?.textContent?.trim();
      if (tables.length > 1) rows.push([title || `Tabel ${i + 1}`]);
      rows = rows.concat(tableRows(t));
      if (i < tables.length - 1) rows.push([]);
    });
  } else {
    rows = [['Ringkasan', 'Nilai'], ...$$('main .stat').map((s) => [$('.stat__label', s)?.textContent?.trim() || '', $('.stat__value', s)?.textContent?.trim() || ''])];
  }
  downloadCsv(name, rows);
  toast({ title: 'File diunduh', desc: `${name}.csv · ${Math.max(0, rows.length - 1)} baris`, tone: 'light' });
}

/** Hapus baris/kartu terdekat dengan opsi "Urungkan". */
export function removeWithUndo(item: HTMLElement, title: string, onRemove?: () => void, onUndo?: () => void) {
  const parent = item.parentElement!, next = item.nextSibling;
  item.classList.add('is-removing');
  setTimeout(() => {
    item.remove();
    item.classList.remove('is-removing');
    onRemove?.();
    toast({ title, tone: 'light', action: 'Urungkan', duration: 6000, onAction: () => { parent.insertBefore(item, next); flash(item); onUndo?.(); } });
  }, 220);
}

const NOTIFS = [
  ['DP Rp 1.061.000 diterima', 'Nisa Collection · VA BCA', '2 mnt', '/app/tagihan'],
  ['Bukti transfer perlu dicek', 'Toko Zahwa · Rp 12.150.000', '14 mnt', '/app/pesanan-detail'],
  ['3 pesanan baru', 'PO Lebaran · Batch 2', '1 jam', '/app/pesanan'],
  ['Laila Store ingin bergabung', 'Mendaftar sebagai Reseller', '3 jam', '/app/mitra'],
  ['Kuota Gamis Alesha 91% terisi', 'Pertimbangkan tambah kuota', '5 jam', '/app/sesi-po-detail'],
  ['Pengingat pelunasan terkirim', '23 mitra · via WhatsApp', 'Kemarin', '/app/tagihan'],
  ['Rekap produksi siap', 'PO Khimar Januari', '2 hari', '/app/rekap'],
];

register({
  export: (el) => exportPage(el),
  filter: (el) => openFilter(el),
  wa: (el) => wa(el.dataset.text || 'Halo, saya ingin bertanya tentang Prapesan.', el.dataset.phone || STORE_WA),
  remove: (el) => {
    const item = el.closest<HTMLElement>(el.dataset.item || 'tr, article, li, .card');
    if (item) removeWithUndo(item, el.dataset.done || 'Dihapus');
  },
  'notif-read': () => {
    $$('.notif.is-unread').forEach((n) => n.classList.remove('is-unread'));
    $$('.notif__dot, .icon-btn__dot').forEach((d) => d.remove());
    $('summary[aria-label^="Notifikasi"]')?.setAttribute('aria-label', 'Notifikasi');
    sessionStorage.setItem('prapesan-notif-read', '1');
    toast({ title: 'Semua notifikasi ditandai dibaca', tone: 'light', duration: 2500 });
  },
  'notif-all': () => {
    $('details.dropdown[open]')?.removeAttribute('open');
    const list = h('div', { class: 'stack' });
    NOTIFS.forEach(([a, b, w, href]) => list.append(h('a', { class: 'notif', href }, h('div', { class: 'grow' }, h('div', { class: 'small semibold', text: a }), h('div', { class: 'xs subtle', text: b })), h('span', { class: 'xs subtle', text: w }))));
    const { close } = showDialog({ title: 'Semua notifikasi', desc: '7 hari terakhir', body: list });
    list.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) close(); });
  },
  'size-chart': () => {
    const rows = [['S', '96', '135', '58'], ['M', '100', '137', '59'], ['L', '106', '139', '60'], ['XL', '112', '141', '61']];
    const t = h('table', { class: 'table table--compact' }, h('thead', {}, h('tr', {}, ...['Ukuran', 'Lingkar dada', 'Panjang', 'Lengan'].map((x) => h('th', { text: x })))),
      h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((x, i) => h('td', { class: i ? 'num' : 'semibold', text: i ? `${x} cm` : x }))))));
    showDialog({ title: 'Tabel ukuran Gamis Alesha', desc: 'Toleransi ±2 cm. Model memakai ukuran M (tinggi 160 cm).', body: h('div', { class: 'table-wrap' }, t) });
  },
  'install-app': () => showDialog({
    title: 'Pasang Prapesan di HP', desc: 'Tanpa Play Store, cukup dari browser.',
    body: '<ol class="stack gap-2 small" style="padding-left:18px"><li><b>Android (Chrome):</b> ketuk menu ⋮ lalu <b>Tambahkan ke layar utama</b>.</li><li><b>iPhone (Safari):</b> ketuk tombol Bagikan lalu <b>Tambah ke Layar Utama</b>.</li><li>Ikon Nurra Label muncul di layar HP dan terbuka seperti aplikasi.</li></ol>',
  }),
  'choose-file': (el) => {
    const input = h('input', { type: 'file', accept: el.dataset.accept || '*' }) as HTMLInputElement;
    input.addEventListener('change', () => {
      const f = input.files?.[0];
      if (!f) return;
      el.dispatchEvent(new CustomEvent('prapesan:file', { bubbles: true, detail: f }));
      if (!el.dataset.silent) toast({ title: el.dataset.done || 'File diterima', desc: f.name, tone: 'light' });
    });
    input.click();
  },
});

/** Delegasi klik untuk [data-act] + pencegah lompatan link "#". */
export function bindActions(signal: AbortSignal) {
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const el = t.closest<HTMLElement>('[data-act]');
    if (el) {
      const fn = registry[el.dataset.act!];
      if (fn) { e.preventDefault(); fn(el, e); return; }
    }
    const a = t.closest('a[href="#"]');
    if (a) e.preventDefault();
  }, { signal });
}
