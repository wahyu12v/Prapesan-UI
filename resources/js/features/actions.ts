// Aksi umum lewat atribut data-act="…" (didelegasikan dari document, berlaku di semua halaman).
import { $, $$, flash, toast } from '../lib/ui';
import { h, showDialog } from '../lib/dialog';
import { brandHtml, downloadCsv, printPreview, slug, tableRows, today } from '../lib/files';
import { openFilter } from '../lib/live';

export type Handler = (el: HTMLElement, e: MouseEvent) => void;
const registry: Record<string, Handler> = {};
export const register = (acts: Record<string, Handler>) => Object.assign(registry, acts);

const PRAPESAN_WA = '6281234567890';
export const wa = (text: string, phone = '') => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
export const fail = (error: Error) => toast({ title: 'Belum berhasil', desc: error.message, tone: 'danger', duration: 6000 });

/** Ekspor tabel yang terlihat di halaman menjadi CSV untuk Excel (laporan, rekap, ringkasan). */
function exportPage(el: HTMLElement) {
  const scope = el.dataset.scope === 'card' ? el.closest('section, .card') : null;
  const tables = $$<HTMLTableElement>('table', scope ?? $('main')!).filter((t) => t.offsetParent !== null);
  const name = `prapesan-${slug($('main h1')?.textContent?.trim() || 'data')}-${today()}`;
  let rows: string[][] = [];
  tables.forEach((t, i) => {
    if (tables.length > 1) rows.push([t.closest('section, .card')?.querySelector('h3, h2')?.textContent?.trim() || `Tabel ${i + 1}`]);
    rows = rows.concat(tableRows(t));
    if (i < tables.length - 1) rows.push([]);
  });
  if (!scope) {
    const stats = $$('main .stat').map((s) => [$('.stat__label', s)?.textContent?.trim() || '', $('.stat__value', s)?.textContent?.trim() || '']);
    if (stats.length) rows = [['Ringkasan', 'Nilai'], ...stats, ...(rows.length ? [[], ...rows] : [])];
  }
  downloadCsv(name, rows);
  toast({ title: 'File diunduh', desc: `${name}.csv`, tone: 'light' });
}

/** Hapus baris/kartu terdekat dari layar dengan opsi "Urungkan" (untuk isian yang belum disimpan). */
export function removeWithUndo(item: HTMLElement, title: string, onChange?: () => void) {
  const parent = item.parentElement!, next = item.nextSibling;
  item.classList.add('is-removing');
  setTimeout(() => {
    item.remove();
    item.classList.remove('is-removing');
    onChange?.();
    toast({ title, tone: 'light', action: 'Urungkan', duration: 6000, onAction: () => { parent.insertBefore(item, next); flash(item); onChange?.(); } });
  }, 220);
}

const READ = 'prapesan-notif-read';
function markRead() {
  $$('.notif.is-unread').forEach((n) => n.classList.remove('is-unread'));
  $$('.notif__dot, .icon-btn__dot').forEach((d) => d.remove());
  $('summary[aria-label^="Notifikasi"]')?.setAttribute('aria-label', 'Notifikasi');
}

register({
  export: (el) => exportPage(el),
  'export-list': (el) => {
    const url = new URL(el.dataset.url!);
    url.search = location.search;
    location.assign(url);
    toast({ title: 'File diunduh', desc: 'Semua data sesuai pencarian dan filter yang aktif', tone: 'light' });
  },
  'rekap-print': () => {
    const table = $<HTMLTableElement>('main table');
    if (!table) { toast({ title: 'Belum ada data untuk dicetak', tone: 'light' }); return; }
    const title = $('main .card__head h3')!.textContent!.trim();
    printPreview('Rekap produksi', `${brandHtml()}<h2 style="margin:24px 0 4px">${title}</h2><p class="muted">${$('main .page-head p')!.textContent!.trim()}</p>${table.outerHTML}`);
  },
  'rekap-share': () => {
    const rows = tableRows($<HTMLTableElement>('main table')!);
    wa(`${$('main .card__head h3')!.textContent!.trim()}\n${rows.map((r) => r.join(' | ')).join('\n')}`);
  },
  filter: (el) => openFilter(el),
  wa: (el) => wa(el.dataset.text || 'Halo, saya ingin bertanya tentang Prapesan.', el.dataset.phone ?? PRAPESAN_WA),
  remove: (el) => {
    const item = el.closest<HTMLElement>(el.dataset.item || 'tr, article, li, .card');
    if (item) removeWithUndo(item, el.dataset.done || 'Dihapus');
  },
  'notif-read': () => {
    markRead();
    sessionStorage.setItem(READ, '1');
    toast({ title: 'Semua notifikasi ditandai dibaca', tone: 'light', duration: 2500 });
  },
  'notif-all': () => {
    const menu = $('details.dropdown[open]');
    const list = h('div', { class: 'stack' }, ...$$('.notif', menu ?? document).map((n) => n.cloneNode(true)));
    menu?.removeAttribute('open');
    showDialog({ title: 'Semua notifikasi', body: list });
  },
  'size-chart': (el) => {
    const rows = [['S', '96', '135', '58'], ['M', '100', '137', '59'], ['L', '106', '139', '60'], ['XL', '112', '141', '61']];
    const t = h('table', { class: 'table table--compact' }, h('thead', {}, h('tr', {}, ...['Ukuran', 'Lingkar dada', 'Panjang', 'Lengan'].map((x) => h('th', { text: x })))),
      h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((x, i) => h('td', { class: i ? 'num' : 'semibold', text: i ? `${x} cm` : x }))))));
    showDialog({ title: `Tabel ukuran ${el.dataset.name || ''}`.trim(), desc: 'Toleransi ±2 cm. Model memakai ukuran M (tinggi 160 cm).', body: h('div', { class: 'table-wrap' }, t) });
  },
  'install-app': () => showDialog({
    title: 'Pasang Prapesan di HP', desc: 'Tanpa Play Store, cukup dari browser.',
    body: '<ol class="stack gap-2 small" style="padding-left:18px"><li><b>Android (Chrome):</b> ketuk menu ⋮ lalu <b>Tambahkan ke layar utama</b>.</li><li><b>iPhone (Safari):</b> ketuk tombol Bagikan lalu <b>Tambah ke Layar Utama</b>.</li><li>Ikon toko muncul di layar HP dan terbuka seperti aplikasi.</li></ol>',
  }),
  'choose-file': (el) => {
    const input = h('input', { type: 'file', accept: el.dataset.accept || '*' }) as HTMLInputElement;
    input.addEventListener('change', () => {
      const f = input.files?.[0];
      if (!f) return;
      el.dispatchEvent(new CustomEvent('prapesan:file', { bubbles: true, detail: f }));
      if (!el.dataset.upload) toast({ title: el.dataset.done || 'File diterima', desc: f.name, tone: 'light' });
    });
    input.click();
  },
});

/** Delegasi klik untuk [data-act] + pencegah lompatan link "#". */
export function bindActions() {
  if (sessionStorage.getItem(READ)) markRead();
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const el = t.closest<HTMLElement>('[data-act]');
    const act = el && registry[el.dataset.act!];
    if (act) { e.preventDefault(); act(el, e); return; }
    if (t.closest('a[href="#"]')) e.preventDefault();
  });
}
