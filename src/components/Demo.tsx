'use client';

// Mesin demo: membuat setiap tombol berfungsi tanpa backend. Data perubahan disimpan di localStorage
// (src/demo/store.ts) sehingga terasa seperti aplikasi sungguhan selama presentasi.
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { bindActions } from '@/demo/actions';
import { bindCatalog } from '@/demo/catalog';
import { bindLists } from '@/demo/lists';
import { bindOrders } from '@/demo/orders';
import { bindPartners } from '@/demo/partners';
import { bindRole, loginAs, setRole, type Role } from '@/demo/role';
import { bindSessions } from '@/demo/sessions';
import { bindSettings } from '@/demo/settings';
import { bindStorefront } from '@/demo/storefront';
import { $$ } from '@/lib/ui';

let current: { main: Element; path: string; ac: AbortController } | null = null;

export default function Demo() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const ac = new AbortController();
    bindActions(ac.signal);
    // Tombol "Masuk cepat" di halaman login; navigasinya tetap oleh <Link>
    document.addEventListener('click', (e) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-login]');
      if (el) loginAs(el.dataset.login as Role);
    }, { capture: true, signal: ac.signal });
    // Masuk lewat formulir biasa = pemilik toko
    document.addEventListener('submit', (e) => {
      const f = e.target as HTMLFormElement;
      if (f.matches('form[data-demo="/app"]') && f.checkValidity()) setRole('owner');
    }, { capture: true, signal: ac.signal });
    return () => ac.abort();
  }, []);

  useEffect(() => {
    // Satu kali per halaman: modul mengubah DOM (menambah baris tersimpan), jadi tidak boleh jalan dua kali
    // untuk <main> yang sama (StrictMode di dev menjalankan efek dua kali). Listener halaman lama dilepas
    // saat halaman baru dipasang.
    const main = document.querySelector('main');
    if (!main || (current?.main === main && current.path === pathname)) return;
    current?.ac.abort();
    const ac = new AbortController();
    current = { main, path: pathname, ac };
    const path = pathname.replace(/\/$/, '') || '/';
    if (!bindRole(path)) { router.replace('/app'); return; }
    // tiap modul berdiri sendiri: galat di satu modul tidak boleh mematikan halaman
    for (const bind of [bindOrders, bindPartners, bindCatalog, bindSessions, bindSettings, bindStorefront]) {
      try { bind(path, ac.signal); } catch (err) { console.warn('[demo]', bind.name, err); }
    }
    try { bindLists(ac.signal); } catch (err) { console.warn('[demo] lists', err); }
    if (sessionStorage.getItem('prapesan-notif-read')) {
      $$('.notif.is-unread').forEach((n) => n.classList.remove('is-unread'));
      $$('.notif__dot, .icon-btn__dot').forEach((d) => d.remove());
    }
  }, [pathname, router]);

  return null;
}
