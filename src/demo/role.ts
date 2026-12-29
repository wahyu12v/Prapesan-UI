// Peran demo (Owner / Admin): dipilih di halaman Masuk, disimpan bersama data demo lain.
// Bagian khusus Owner ditandai `data-owner-only` dan disembunyikan lewat CSS (html[data-role="admin"]).
import { $, toast } from '@/lib/ui';
import { get, set } from './store';

export type Role = 'owner' | 'admin';
const USERS: Record<Role, { name: string; short: string; initials: string; label: string }> = {
  owner: { name: 'Rina Aulia', short: 'Rina', initials: 'RA', label: 'Owner' },
  admin: { name: 'Sarah Nabila', short: 'Sarah', initials: 'SN', label: 'Admin' },
};
/** Halaman yang tidak boleh dibuka Admin, sesuai tabel "Hak akses per peran". */
const OWNER_PAGES = ['/app/laporan', '/app/langganan'];

export function setRole(role: Role) {
  set('role', role);
  document.documentElement.dataset.role = role;
}

export function loginAs(role: Role) {
  setRole(role);
  toast({ title: `Masuk sebagai ${USERS[role].name}`, desc: `${USERS[role].label} · data contoh Nurra Label`, tone: 'light' });
}

/** Terapkan identitas ke dashboard. Mengembalikan false bila halaman ini tertutup untuk peran tersebut. */
export function bindRole(path: string) {
  if (path !== '/app' && !path.startsWith('/app/')) return true;
  const role = get<Role>('role', 'owner');
  const u = USERS[role] ?? USERS.owner;
  document.documentElement.dataset.role = role;
  const btn = $('.user-btn');
  if (btn) {
    $('.avatar', btn)!.textContent = u.initials;
    $('.semibold', btn)!.textContent = u.name;
    $('.xs', btn)!.textContent = u.label;
  }
  const h1 = $('main h1');
  if (h1 && /^Assalamualaikum/.test(h1.textContent || '')) h1.textContent = `Assalamualaikum, ${u.short}`;
  if (role === 'admin' && OWNER_PAGES.includes(path)) {
    toast({ title: 'Khusus Owner', desc: 'Masuk sebagai Owner untuk membuka halaman ini.', tone: 'light' });
    return false;
  }
  return true;
}
