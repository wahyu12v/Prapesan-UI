// Smooth scroll berinersia (Lenis) yang disinkronkan dengan ScrollTrigger lewat ticker GSAP.
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './core';

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis) return lenis;
  lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    anchors: { offset: -84 },
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
    // Modal, sheet, dropdown, dan area yang bisa digulir sendiri tetap memakai scroll native
    prevent: (node) => !!node.closest('dialog, .dropdown__menu, .mobile-menu, .table-wrap, [data-lenis-prevent]'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function raf(time: number) { lenis?.raf(time * 1000); }

export function stopSmoothScroll() {
  gsap.ticker.remove(raf);
  lenis?.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

/** Dipanggil setiap pindah rute: lompat ke atas (kecuali ada #hash) dan ukur ulang tinggi halaman. */
export function resetScrollForRoute() {
  if (!lenis) return;
  if (!location.hash) lenis.scrollTo(0, { immediate: true, force: true });
  lenis.resize();
}

/** Kunci/lepas scroll (menu HP terbuka, dsb.). */
export function lockScroll(lock: boolean) {
  if (!lenis) return;
  if (lock) lenis.stop(); else lenis.start();
}
