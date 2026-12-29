// Orkestrator lapisan gerak: Lenis + transisi halaman + koreografi per jenis halaman.
// Pengguna dengan "kurangi gerakan" tidak menjalankan apa pun dari sini (konten tampil langsung).
import { gsap, pageKind, reducedMotion, ScrollTrigger } from './core';
import { dashboard, navPill, onNavLeave } from './dashboard';
import { landing } from './landing';
import { lockScroll, startSmoothScroll } from './smooth-scroll';
import { store } from './store';
import { enterPage, interceptLinks } from './transitions';

export function startMotion() {
  if (!document.documentElement.classList.contains('mo') || reducedMotion()) return;
  (window as unknown as { __moReady?: boolean }).__moReady = true;

  startSmoothScroll();
  interceptLinks((href) => location.assign(href), onNavLeave);
  document.addEventListener('prapesan:lock', (e) => lockScroll((e as CustomEvent<boolean>).detail));
  document.addEventListener('prapesan:swap', (e) => {
    if ((e as CustomEvent<HTMLElement>).detail.dataset.part === 'sidebar') navPill();
    ScrollTrigger.refresh();
  });

  const kind = pageKind();
  gsap.context(() => {
    enterPage(kind);
    if (kind === 'site' || kind === 'docs') landing();
    if (kind === 'app') dashboard();
    if (kind === 'store') store();
  });
  // Ukuran baru setelah font termuat, supaya posisi pemicu scroll akurat
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
