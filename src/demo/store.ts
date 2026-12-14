// Penyimpanan data demo di localStorage: perubahan (pesanan baru, level, keranjang, dst.) tetap ada
// saat pindah halaman atau memuat ulang. Reset lewat Pengaturan → "Reset data demo".
const KEY = 'prapesan-demo-v1';
type Db = Record<string, unknown>;

function read(): Db {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}

export function get<T>(k: string, fallback: T): T {
  const v = read()[k];
  return v === undefined ? fallback : (v as T);
}

export function set<T>(k: string, v: T) {
  const db = read();
  db[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* mode privat: abaikan */ }
}

export function update<T>(k: string, fallback: T, fn: (v: T) => T) {
  const next = fn(get(k, fallback));
  set(k, next);
  return next;
}

export function resetDemo() {
  try { localStorage.removeItem(KEY); } catch { /* abaikan */ }
}

/** Nomor urut berikutnya untuk sebuah seri (PO, INV, dst.). */
export function nextNo(series: string, start: number) {
  return update<number>(`seq:${series}`, start, (n) => n + 1);
}

/** Waktu "sekarang" bergaya data contoh: tanggal demo 8 Mar 2027 + jam asli. */
export function nowLabel() {
  const d = new Date();
  return `8 Mar, ${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
}
