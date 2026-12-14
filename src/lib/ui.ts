// Primitif UI bersama (dipakai Interactions & mesin demo): query, dialog, toast, pantulan, konfeti.

export const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const rp = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
/** "Rp 2.122.000" / "− Rp 50.000" / "120" → angka. */
export const num = (s: string | null | undefined) => {
  const neg = /[−-]\s*Rp/.test(s || '');
  const v = parseInt((s || '').replace(/[^\d]/g, ''), 10) || 0;
  return neg ? -v : v;
};

export function openDialog(id: string | HTMLDialogElement) {
  const d = (typeof id === 'string' ? document.getElementById(id) : id) as HTMLDialogElement | null;
  if (!d || d.open) return;
  d.classList.remove('is-closing');
  d.showModal();
  const f = $<HTMLElement>('[autofocus], [data-autofocus]', d) || $<HTMLElement>('input:not([type=hidden]), select, textarea', d) || $<HTMLElement>('[data-close].btn, .btn--secondary', d);
  f?.focus();
}

export function closeDialog(d: HTMLDialogElement | null) {
  if (!d || !d.open) return;
  if (reduced()) { d.close(); return; }
  d.classList.add('is-closing');
  d.addEventListener('animationend', () => { d.classList.remove('is-closing'); d.close(); }, { once: true });
}

export type ToastOpt = { title?: string; desc?: string; tone?: string; action?: string; duration?: number; onAction?: () => void };

let region: HTMLDivElement | null = null;
export function toast({ title = 'Berhasil', desc = '', tone = '', action = '', duration = 4000, onAction }: ToastOpt = {}) {
  if (!region || !region.isConnected) {
    region = document.body.appendChild(document.createElement('div'));
    region.className = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
  }
  const t = document.createElement('div');
  t.className = `toast ${tone ? 'toast--' + tone : ''}`;
  t.innerHTML = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${tone === 'danger' ? '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>' : '<path d="M20 6 9 17l-5-5"/>'}</svg>
    <div><div class="toast__title"></div>${desc ? '<div class="toast__desc"></div>' : ''}</div>${action ? '<button class="toast__action" type="button"></button>' : ''}<span class="toast__bar" style="animation-duration:${duration}ms"></span>`;
  t.querySelector('.toast__title')!.textContent = title;
  if (desc) t.querySelector('.toast__desc')!.textContent = desc;
  if (action) t.querySelector('.toast__action')!.textContent = action;
  region.appendChild(t);
  let left = duration, start = Date.now(), timer: ReturnType<typeof setTimeout>;
  const leave = () => { clearTimeout(timer); t.classList.add('is-leaving'); t.addEventListener('animationend', () => t.remove(), { once: true }); };
  const run = () => { start = Date.now(); timer = setTimeout(leave, left); };
  t.addEventListener('mouseenter', () => { clearTimeout(timer); left -= Date.now() - start; });
  t.addEventListener('mouseleave', run);
  t.querySelector('.toast__action')?.addEventListener('click', () => { onAction?.(); leave(); });
  run();
}

/** Pantulan singkat (badge 1 → 1,3 → 1). Kelas dilepas dulu supaya animasi bisa diulang. */
export function bump(el: Element | null) {
  if (!el) return;
  el.classList.remove('is-bump');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('is-bump');
  el.addEventListener('animationend', () => el.classList.remove('is-bump'), { once: true });
}

/** Sorot sebentar elemen yang baru berubah (baris baru, status baru). */
export function flash(el: Element | null) {
  if (!el) return;
  el.classList.remove('is-flash');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('is-flash');
  setTimeout(() => el.classList.remove('is-flash'), 1600);
}

export function confetti() {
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

/** Beri tahu lapisan gerak (Lenis) agar menahan/melepas scroll halaman. */
export const lockScroll = (lock: boolean) => document.dispatchEvent(new CustomEvent('prapesan:lock', { detail: lock }));
