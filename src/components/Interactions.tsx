'use client';

/* =========================================================
   Prapesan · interaksi demo (port dari web/assets/js/app.js)
   Perilaku dipicu lewat atribut data-* di markup, jadi halaman
   tetap berupa server component biasa. Saat backend siap,
   ganti bertahap dengan state React per fitur.

   data-open="id" / data-close     buka/tutup <dialog>
   data-toast='{"title","desc","tone","action"}'
   data-menu-toggle, data-sidebar-toggle
   data-tabs, data-chip-group, data-qty, data-copy
   data-countdown, data-countup (+ data-prefix/suffix/decimals)
   data-password-toggle, data-loading (+ data-href), data-otp
   data-calc, data-select-all, data-filter-list + data-filter-item
   data-confetti (saat halaman dibuka), data-confetti-click
   form[data-demo], form[data-reveal-next], Ctrl/⌘ + K
   ========================================================= */
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

type ToastOpt = { title?: string; desc?: string; tone?: string; action?: string; duration?: number };

const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const rp = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

function openDialog(id: string) {
  const d = document.getElementById(id) as HTMLDialogElement | null;
  if (!d || d.open) return;
  d.classList.remove('is-closing');
  d.showModal();
  const f = $<HTMLElement>('[autofocus], [data-autofocus]', d) || $<HTMLElement>('[data-close].btn, .btn--secondary', d);
  f?.focus();
}
function closeDialog(d: HTMLDialogElement | null) {
  if (!d || !d.open) return;
  if (reduced()) return d.close();
  d.classList.add('is-closing');
  d.addEventListener('animationend', () => { d.classList.remove('is-closing'); d.close(); }, { once: true });
}

let region: HTMLDivElement | null = null;
function toast({ title = 'Berhasil', desc = '', tone = '', action = '', duration = 4000 }: ToastOpt = {}) {
  if (!region || !region.isConnected) {
    region = document.body.appendChild(document.createElement('div'));
    region.className = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
  }
  const t = document.createElement('div');
  t.className = `toast ${tone ? 'toast--' + tone : ''}`;
  t.innerHTML = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${tone === 'danger' ? '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>' : '<path d="M20 6 9 17l-5-5"/>'}</svg>
    <div><div class="toast__title"></div>${desc ? '<div class="toast__desc"></div>' : ''}</div>${action ? '<button class="toast__action"></button>' : ''}<span class="toast__bar" style="animation-duration:${duration}ms"></span>`;
  t.querySelector('.toast__title')!.textContent = title;
  if (desc) t.querySelector('.toast__desc')!.textContent = desc;
  if (action) t.querySelector('.toast__action')!.textContent = action;
  region.appendChild(t);
  let left = duration, start = Date.now(), timer: ReturnType<typeof setTimeout>;
  const leave = () => { t.classList.add('is-leaving'); t.addEventListener('animationend', () => t.remove(), { once: true }); };
  const run = () => { start = Date.now(); timer = setTimeout(leave, left); };
  t.addEventListener('mouseenter', () => { clearTimeout(timer); left -= Date.now() - start; });
  t.addEventListener('mouseleave', run);
  t.querySelector('.toast__action')?.addEventListener('click', leave);
  run();
}

/** Pantulan singkat (storyboard G04: badge 1 → 1,3 → 1). Kelas dilepas dulu supaya animasi bisa diulang. */
/** Beri tahu lapisan gerak (Lenis) agar menahan/melepas scroll halaman. */
const lockScroll = (lock: boolean) => document.dispatchEvent(new CustomEvent('prapesan:lock', { detail: lock }));

function bump(el: Element | null) {
  if (!el) return;
  el.classList.remove('is-bump');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('is-bump');
  el.addEventListener('animationend', () => el.classList.remove('is-bump'), { once: true });
}

function confetti() {
  if (reduced()) return;
  const box = document.body.appendChild(document.createElement('div'));
  box.className = 'confetti';
  const cs = ['#F2B705', '#FDE68A', '#14213D', '#1F7A4D', '#DCEAFE'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;background:${cs[i % 5]};animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * 0.4}s;transform:rotate(${Math.random() * 180}deg)`;
    box.appendChild(p);
  }
  setTimeout(() => box.remove(), 4000);
}

export default function Interactions() {
  const pathname = usePathname();
  const router = useRouter();
  const go = useRef(router.push);
  go.current = router.push;

  /* ---------- Listener global (sekali) ---------- */
  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal };

    document.addEventListener('click', async (e) => {
      const target = e.target as HTMLElement;
      const o = target.closest<HTMLElement>('[data-open]');
      if (o) { e.preventDefault(); openDialog(o.dataset.open!); }
      const c = target.closest<HTMLElement>('[data-close]');
      if (c) { e.preventDefault(); closeDialog(c.closest('dialog')); }
      if (target.tagName === 'DIALOG') closeDialog(target as HTMLDialogElement); // klik backdrop

      const tb = target.closest<HTMLElement>('[data-toast]');
      if (tb) {
        let opt: ToastOpt = {};
        try { opt = JSON.parse(tb.dataset.toast || '{}'); } catch { opt = { title: tb.dataset.toast }; }
        toast(opt);
        // Demo: tambah ke keranjang → badge keranjang bertambah & memantul
        if (/masuk keranjang/i.test(opt.title || '')) {
          // Lapisan gerak (Motion) boleh mengambil alih: gambar produk "terbang" ke keranjang dulu
          const handled = !document.dispatchEvent(new CustomEvent('prapesan:cart', { cancelable: true, detail: { source: tb } }));
          if (!handled) $$('a[href="/toko/keranjang"] .count').forEach((c) => { c.textContent = String((parseInt(c.textContent || '0', 10) || 0) + 1); bump(c); });
        }
      }
      $$<HTMLDetailsElement>('details.dropdown[open]').forEach((d) => { if (!d.contains(target)) d.removeAttribute('open'); });
      if (target.closest('[data-confetti-click]')) confetti();
      if (target.closest('.mobile-menu a')) {
        $('.mobile-menu')?.classList.remove('is-open');
        $('[data-menu-toggle]')?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        lockScroll(false);
      }
      const cp = target.closest<HTMLElement>('[data-copy]');
      if (cp) {
        try { await navigator.clipboard.writeText(cp.dataset.copy!); } catch { /* izin clipboard bisa ditolak */ }
        toast({ title: 'Disalin', desc: cp.dataset.copy, tone: 'light', duration: 2500 });
      }
    }, on);

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const cmdk = document.getElementById('cmdk') as HTMLDialogElement | null;
        if (!cmdk) return;
        e.preventDefault();
        if (cmdk.open) closeDialog(cmdk); else openDialog('cmdk');
      }
    }, on);

    document.addEventListener('submit', (e) => {
      const f = e.target as HTMLFormElement;
      if (f.hasAttribute('data-reveal-next')) {
        e.preventDefault();
        (f.nextElementSibling as HTMLElement | null)?.removeAttribute('hidden');
        return;
      }
      if (!f.hasAttribute('data-demo')) return;
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (f.dataset.demo) go.current(f.dataset.demo); else toast({ title: 'Tersimpan' });
    }, on);

    (window as unknown as { Prapesan: object }).Prapesan = { toast, openDialog, closeDialog, confetti };
    return () => ac.abort();
  }, []);

  /* ---------- Pengikatan per halaman (ulang setiap pindah rute) ---------- */
  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal };
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));

    $$<HTMLDialogElement>('dialog').forEach((d) => d.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(d); }, on));

    // Menu HP & sidebar dashboard
    $$('[data-menu-toggle]').forEach((b) => b.addEventListener('click', () => {
      const m = $('.mobile-menu')!;
      const open = !m.classList.contains('is-open');
      m.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      lockScroll(open);
    }, on));
    const sb = $('.sidebar'), bd = $('.sidebar-backdrop');
    const setSidebar = (open: boolean) => { sb?.classList.toggle('is-open', open); bd?.classList.toggle('is-open', open); };
    $$('[data-sidebar-toggle]').forEach((b) => b.addEventListener('click', () => setSidebar(!sb?.classList.contains('is-open')), on));
    bd?.addEventListener('click', () => setSidebar(false), on);

    // Tabs
    $$('[data-tabs]').forEach((group) => {
      const tabs = $$('[role="tab"]', group);
      const select = (t: HTMLElement) => tabs.forEach((x) => {
        const sel = x === t;
        x.setAttribute('aria-selected', String(sel));
        x.tabIndex = sel ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls') || '');
        if (p) p.hidden = !sel;
      });
      tabs.forEach((t, i) => {
        t.addEventListener('click', (e) => { e.preventDefault(); select(t); }, on);
        t.addEventListener('keydown', (e) => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
        }, on);
      });
    });

    // Chip filter
    $$('[data-chip-group]').forEach((g) => g.addEventListener('click', (e) => {
      const c = (e.target as HTMLElement).closest('.chip');
      if (!c) return;
      if (g.dataset.chipGroup === 'multi') { c.classList.toggle('is-active'); c.setAttribute('aria-pressed', String(c.classList.contains('is-active'))); return; }
      $$('.chip', g).forEach((x) => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', String(x === c)); });
    }, on));

    // Stepper jumlah
    $$('[data-qty]').forEach((q) => {
      const input = $<HTMLInputElement>('input', q)!;
      const [minus, plus] = $$('button', q);
      const min = +(input.min || 0), max = +(input.max || 9999);
      const set = (v: number) => {
        const next = String(Math.max(min, Math.min(max, v)));
        if (next !== input.value) bump(input);
        input.value = next;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      minus?.addEventListener('click', () => set(+input.value - 1), on);
      plus?.addEventListener('click', () => set(+input.value + 1), on);
    });

    // Hitung mundur
    $$('[data-countdown]').forEach((el) => {
      const raw = el.dataset.countdown!;
      const end = /^\d+$/.test(raw) ? Date.now() + +raw * 1000 : new Date(raw).getTime();
      const parts = $$('span', el);
      const tick = () => {
        const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
        const v = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0'));
        parts.forEach((p, i) => (p.textContent = v[i]));
        el.classList.toggle('is-urgent', s < 3600);
        if (s > 0) later(tick, 1000);
      };
      tick();
    });

    // Angka naik
    const fmt = (n: number, dec: number) => n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    $$('[data-countup]').forEach((el) => {
      const to = parseFloat(el.dataset.countup!), dec = +(el.dataset.decimals || 0);
      const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      if (reduced()) { el.textContent = pre + fmt(to, dec) + suf; return; }
      if (document.documentElement.classList.contains('mo')) return; // dianimasikan oleh lapisan gerak
      const from = to * 0.9, t0 = performance.now(), dur = 600;
      const step = (t: number) => {
        if (ac.signal.aborted) return;
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(from + (to - from) * k, dec) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    // Sandi
    $$('[data-password-toggle]').forEach((b) => b.addEventListener('click', () => {
      const i = b.closest('.input-group')!.querySelector('input')!;
      i.type = i.type === 'password' ? 'text' : 'password';
      b.setAttribute('aria-label', i.type === 'password' ? 'Tampilkan sandi' : 'Sembunyikan sandi');
    }, on));

    // Tombol memuat → berhasil (demo)
    $$<HTMLButtonElement>('[data-loading]').forEach((b) => b.addEventListener('click', (e) => {
      if (b.tagName === 'A' || b.type === 'submit') e.preventDefault();
      if (b.classList.contains('is-loading')) return;
      const html = b.innerHTML, w = b.offsetWidth;
      b.style.width = w + 'px';
      b.classList.add('is-loading');
      b.setAttribute('aria-busy', 'true');
      b.innerHTML = '<span class="spinner"></span><span class="btn__label">Memproses…</span>';
      later(() => {
        b.classList.remove('is-loading');
        b.classList.add('is-success');
        b.removeAttribute('aria-busy');
        b.innerHTML = '<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span></span>';
        b.querySelector('span')!.textContent = b.dataset.loading || 'Tersimpan';
        later(() => {
          if (b.dataset.href) { go.current(b.dataset.href); return; }
          b.classList.remove('is-success');
          b.innerHTML = html;
          b.style.width = '';
        }, 1200);
      }, 900);
    }, on));

    // OTP
    $$('[data-otp]').forEach((g) => {
      const ins = $$<HTMLInputElement>('input', g);
      ins.forEach((i, k) => {
        i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value && ins[k + 1]) ins[k + 1].focus(); }, on);
        i.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); }, on);
        i.addEventListener('paste', (e) => {
          const t = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
          if (!t) return;
          e.preventDefault();
          ins.forEach((x, j) => (x.value = t[j] || ''));
          ins[Math.min(t.length, ins.length) - 1].focus();
        }, on);
      });
    });

    // Kalkulator biaya langganan
    $$('[data-calc]').forEach((c) => {
      const r = $<HTMLInputElement>('input[type=range]', c)!;
      const out = $('[data-calc-omzet]', c)!, fee = $('[data-calc-fee]', c)!, pct = $('[data-calc-pct]', c)!;
      const upd = () => {
        const omzet = +r.value * 1e6;
        const usaha = Math.min(249000 + omzet * 0.003, 749000);
        out.textContent = rp(omzet);
        fee.textContent = rp(usaha) + ' / bulan';
        pct.textContent = '≈ ' + ((usaha / omzet) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '% dari omzet · paket Mulai: ' + rp(Math.min(omzet * 0.01, 99000));
        r.style.background = `linear-gradient(90deg, var(--c-gold) ${((+r.value - +r.min) / (+r.max - +r.min)) * 100}%, rgba(255,255,255,.2) 0)`;
      };
      r.addEventListener('input', upd, on);
      upd();
    });

    // Pilih semua baris
    $$<HTMLInputElement>('[data-select-all]').forEach((all) => {
      const table = all.closest('table')!;
      const boxes = () => $$<HTMLInputElement>('tbody input[type=checkbox]', table);
      const bar = document.querySelector<HTMLElement>(all.dataset.selectAll!);
      const sync = () => {
        const n = boxes().filter((b) => b.checked).length;
        if (bar) { bar.hidden = n === 0; const c = $('[data-selected-count]', bar); if (c) c.textContent = String(n); }
        all.checked = n === boxes().length;
        all.indeterminate = n > 0 && n < boxes().length;
      };
      all.addEventListener('change', () => { boxes().forEach((b) => (b.checked = all.checked)); sync(); }, on);
      table.addEventListener('change', (e) => { const t = e.target as HTMLInputElement; if (t !== all && t.type === 'checkbox') sync(); }, on);
      sync();
    });

    // Filter teks sederhana
    $$<HTMLInputElement>('[data-filter-list]').forEach((input) => {
      const list = document.querySelector(input.dataset.filterList!);
      if (!list) return;
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        $$('[data-filter-item]', list).forEach((it) => { it.hidden = !!q && !it.textContent!.toLowerCase().includes(q); });
      }, on);
    });

    // Command palette
    const cmdk = document.getElementById('cmdk');
    if (cmdk) {
      const input = $<HTMLInputElement>('input', cmdk)!;
      const items = () => $$<HTMLAnchorElement>('.cmdk__item', cmdk).filter((i) => !i.hidden);
      let idx = 0;
      const mark = () => items().forEach((it, i) => it.classList.toggle('is-active', i === idx));
      input.addEventListener('input', () => {
        const q = input.value.toLowerCase();
        $$('.cmdk__item', cmdk).forEach((it) => (it.hidden = !!q && !it.textContent!.toLowerCase().includes(q)));
        idx = 0;
        mark();
      }, on);
      input.addEventListener('keydown', (e) => {
        const n = items().length;
        if (!n) return;
        if (e.key === 'ArrowDown') { idx = (idx + 1) % n; mark(); e.preventDefault(); }
        if (e.key === 'ArrowUp') { idx = (idx - 1 + n) % n; mark(); e.preventDefault(); }
        if (e.key === 'Enter') { const it = items()[idx]; if (it) go.current(it.getAttribute('href')!); }
      }, on);
      mark();
    }

    // Header situs: bayangan setelah mulai scroll
    const header = $('.site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
      onScroll();
    }

    // Konfeti saat halaman dibuka
    if ($('[data-confetti]')) later(confetti, 300);

    // Dropzone (visual)
    $$('.dropzone').forEach((z) => {
      ['dragenter', 'dragover'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.add('is-over'); }, on));
      ['dragleave', 'drop'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.remove('is-over'); }, on));
      z.addEventListener('drop', (e) => { const f = (e as DragEvent).dataTransfer?.files[0]; if (f) toast({ title: 'File diterima', desc: f.name, tone: 'light' }); }, on);
    });

    return () => {
      ac.abort();
      timers.forEach(clearTimeout);
      document.body.style.overflow = '';
    };
  }, [pathname]);

  return null;
}
