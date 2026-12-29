// Data contoh bersama (katalog, mitra, level) + util baris tabel yang dipakai beberapa halaman.
import { $, $$ } from '@/lib/ui';
import { get } from './store';

export type Product = { name: string; img: string; price: number; meta: string };
export const PRODUCTS: Product[] = [
  { name: 'Gamis Alesha', img: 'gamis-alesha', price: 239000, meta: '5 warna × 4 ukuran' },
  { name: "Khimar Syar'i Nadia", img: 'khimar-nadia', price: 129000, meta: '6 warna · all size' },
  { name: 'Set Zahwa', img: 'set-zahwa', price: 289000, meta: '3 warna × 3 ukuran' },
  { name: 'Hampers Nastar Premium', img: 'hampers-nastar', price: 185000, meta: '1 varian' },
  { name: 'Gamis Kaila Linen', img: 'gamis-kaila', price: 259000, meta: '4 warna × 4 ukuran' },
  { name: 'Khimar Aisyah Jersey', img: 'khimar-aisyah', price: 89000, meta: '8 warna · all size' },
];
export const productImg = (p: Product) => `/assets/img/produk/${p.img}.webp`;

export type Level = { name: string; cut: number; min: number; mitra: number };
export const DEFAULT_LEVELS: Level[] = [
  { name: 'Distributor', cut: 50000, min: 100, mitra: 4 },
  { name: 'Agen', cut: 40000, min: 30, mitra: 12 },
  { name: 'Reseller', cut: 24000, min: 6, mitra: 37 },
  { name: 'Member', cut: 0, min: 0, mitra: 10 },
];
export const levels = () => get<Level[]>('levels', DEFAULT_LEVELS);

export const MITRA: [string, string][] = [
  ['Nisa Collection', 'Reseller'], ['Annisa Hijab', 'Agen'], ['Toko Zahwa', 'Distributor'], ['Butik Mawar', 'Reseller'],
  ['Rumah Gamis Ummi', 'Agen'], ['Fitri Outfit', 'Member'], ['Hanifa Shop', 'Reseller'], ['Laila Store', 'Reseller'],
];

export const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export const TONE: Record<string, string> = {
  'menunggu dp': 'warning', 'belum dibayar': 'warning', menunggu: 'warning', 'cek bukti': 'info', 'perlu dicek': 'info',
  'dp lunas': 'success', lunas: 'success', aktif: 'success', selesai: 'success', dibuka: 'success',
  batal: 'danger', ditolak: 'danger', 'jatuh tempo': 'danger', kedaluwarsa: 'danger', ditutup: 'plain', diarsipkan: 'plain',
};

export function setBadge(b: Element | null, text: string) {
  if (!b) return;
  b.className = `badge badge--${TONE[text.toLowerCase()] || 'plain'}`;
  b.textContent = text;
}

/** Isi baris hasil kloning berdasarkan judul kolom tabel (No. pesanan, Mitra, Qty, Total, Status, Tanggal …). */
export function fillRow(tr: HTMLTableRowElement, data: Record<string, string>, table: HTMLTableElement) {
  const heads = $$('thead th', table).map((th) => th.textContent!.trim().toLowerCase());
  [...tr.cells].forEach((td, i) => {
    const key = heads[i] || '';
    const v = Object.entries(data).find(([k]) => key.startsWith(k))?.[1];
    if (v === undefined) {
      const cb = $<HTMLInputElement>('input[type=checkbox]', td);
      if (cb) { cb.checked = false; cb.setAttribute('aria-label', `Pilih ${data['no'] || ''}`); }
      return;
    }
    if (key.startsWith('mitra')) {
      const [name, sub] = v.split('|');
      const nm = $('.semibold', td) || td;
      nm.textContent = name;
      const s = $('.xs', td); if (s) s.textContent = sub || '';
      const av = $('.avatar', td); if (av) av.textContent = initials(name);
    } else if (key.startsWith('status')) setBadge($('.badge', td), v);
    else {
      const link = $('a', td) || $('.semibold', td);
      if (link) link.textContent = v; else td.textContent = v;
    }
  });
  tr.hidden = false;
  return tr;
}
