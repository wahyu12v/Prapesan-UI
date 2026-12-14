// Berkas nyata untuk demo: unduh CSV (dibuka Excel), cetak dokumen (label, invoice, kuitansi), gambar QR.
import { h, showDialog } from './modal';

export function download(name: string, content: BlobPart, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = h('a', { href: url, download: name }) as HTMLAnchorElement;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
export const today = () => new Date().toISOString().slice(0, 10);

const cell = (t: string) => {
  const v = t.replace(/\s+/g, ' ').trim();
  return /[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
};

/** Tabel HTML → baris CSV. Kolom tanpa judul (kotak centang, tombol) dilewati; baris tersembunyi tidak ikut. */
export function tableRows(table: HTMLTableElement) {
  const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent!.trim());
  const keep = heads.map((t) => !!t);
  const rows = [heads.filter((_, i) => keep[i])];
  table.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach((tr) => {
    if (tr.hidden || tr.classList.contains('demo-empty-row')) return;
    const cells = [...tr.cells].map((td) => {
      const input = td.querySelector<HTMLInputElement | HTMLSelectElement>('input:not([type=checkbox]), select');
      return input ? input.value : td.innerText || td.textContent || '';
    });
    rows.push(cells.filter((_, i) => keep[i] ?? true));
  });
  return rows;
}

/** CSV ber-BOM dengan pemisah titik koma: langsung rapi saat dibuka Excel berbahasa Indonesia. */
export function downloadCsv(name: string, rows: string[][]) {
  download(name.endsWith('.csv') ? name : `${name}.csv`, '﻿' + rows.map((r) => r.map(cell).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
}

/* ---------- Cetak ---------- */
const PRINT_CSS = `*{box-sizing:border-box}body{margin:0;padding:24px;font:13px/1.5 'Plus Jakarta Sans',system-ui,sans-serif;color:#14213D;background:#fff}
h1,h2,h3{font-family:Outfit,system-ui,sans-serif;margin:0}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #E7E1D4}
th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#5B6475}.r{text-align:right}.muted{color:#5B6475}.brand{display:flex;align-items:center;gap:8px;font:700 18px Outfit,sans-serif}
.brand i{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#14213D;color:#FDE68A;font-style:normal}
.row{display:flex;justify-content:space-between;gap:16px}.total{font:700 18px Outfit,sans-serif}.pill{display:inline-block;padding:2px 10px;border-radius:99px;background:#E6F4EC;color:#1F7A4D;font-weight:700;font-size:12px}
.labels{display:grid;grid-template-columns:1fr 1fr;gap:12px}.label{border:1.5px dashed #14213D;border-radius:10px;padding:14px;break-inside:avoid}.label h3{font-size:16px}
@page{margin:12mm}`;

/** Pratinjau cetak di dialog; tombol "Cetak" membuka dialog cetak browser (bisa simpan sebagai PDF). */
export function printPreview(title: string, html: string) {
  const doc = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${title}</title><style>${PRINT_CSS}</style></head><body>${html}</body></html>`;
  const frame = h('iframe', { class: 'print-frame', title: `Pratinjau ${title}` }) as HTMLIFrameElement;
  frame.srcdoc = doc;
  showDialog({
    title, desc: 'Pratinjau dokumen. Pilih "Simpan sebagai PDF" di dialog cetak untuk menyimpan berkas.', size: 'lg', body: frame,
    actions: [{ label: 'Tutup', kind: 'secondary' }, { label: 'Cetak', onClick: () => { frame.contentWindow?.print(); return false; } }],
  });
}

export const brandHtml = (store = 'Nurra Label') => `<div class="brand"><i>P</i>${store}</div>`;

/* ---------- QR & barcode (pola tiruan yang konsisten per teks) ---------- */
function hash(s: string) {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
}

export function qrSvg(text: string, size = 200) {
  const n = 25, r = hash(text), u = size / n;
  const finder = (x: number, y: number) => `<rect x="${x * u}" y="${y * u}" width="${7 * u}" height="${7 * u}" fill="#14213D"/><rect x="${(x + 1) * u}" y="${(y + 1) * u}" width="${5 * u}" height="${5 * u}" fill="#fff"/><rect x="${(x + 2) * u}" y="${(y + 2) * u}" width="${3 * u}" height="${3 * u}" fill="#14213D"/>`;
  let cells = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const inFinder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    if (!inFinder && r() > 0.52) cells += `<rect x="${x * u}" y="${y * u}" width="${u}" height="${u}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="#fff"/><g fill="#14213D">${cells}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}

export function barcodeSvg(text: string, w = 220, hgt = 46) {
  const r = hash(text);
  let x = 0, bars = '';
  while (x < w) { const bw = 1 + Math.floor(r() * 3); if (r() > 0.4) bars += `<rect x="${x}" width="${bw}" height="${hgt}"/>`; x += bw + 1; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hgt}" width="${w}" height="${hgt}"><g fill="#14213D">${bars}</g></svg>`;
}
