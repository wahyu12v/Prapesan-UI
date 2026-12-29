// Transisi antar halaman: umpan balik saat link diklik, dan koreografi masuk pada kunjungan pertama.
import { gsap, M, pageKind, stage, type PageKind } from './core';

type Dir = 1 | -1; // 1 = maju (masuk dari kanan), -1 = kembali (masuk dari kiri)
// Disimpan di sessionStorage karena setiap halaman dimuat penuh dari server
const KEY = 'prapesan-dir';
let direction: Dir = sessionStorage.getItem(KEY) === '-1' ? -1 : 1;
export const setDirection = (d: Dir) => { direction = d; sessionStorage.setItem(KEY, String(d)); };
export const getDirection = () => direction;

/** Browser mengganti halaman dengan transisi bawaan (lihat @view-transition di motion.css). */
const crossFades = 'CSSViewTransitionRule' in window;

const SKIP = '[data-open],[data-close],[data-toast],[data-copy],[data-loading],[data-act],[target],[download],.pager a';

/** Umpan balik seketika saat link internal diklik. Perpindahannya sendiri tetap diurus browser. */
export function watchLinks(onLeave?: (a: HTMLAnchorElement) => void) {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || a.matches(SKIP)) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    setDirection(a.getAttribute('aria-label') === 'Kembali' ? -1 : 1);
    onLeave?.(a);
    // Browser tanpa transisi antarhalaman: isi memudar sambil halaman berikutnya dimuat
    if (!crossFades) gsap.to(stage(), { autoAlpha: 0, duration: M.exit, ease: M.easeExit, overwrite: true });
  });
  window.addEventListener('popstate', () => setDirection(-1));
  // Kembali lewat bfcache: halaman masih dalam keadaan "keluar", jadi tampilkan lagi
  window.addEventListener('pageshow', (e) => { if (e.persisted && !crossFades) gsap.set(stage(), { autoAlpha: 1, x: 0, y: 0 }); });
}

/** Blok-blok konten yang masuk berurutan. Grid dipecah menjadi kartunya. */
function blocks(root: Element, skip = '') {
  return [...root.children].flatMap((c) => {
    if (skip && c.matches(skip)) return [];
    return c.matches('.grid, .grid-2, .grid-3, .grid-4') ? [...c.children] : [c];
  }) as HTMLElement[];
}

/** Koreografi masuk. Dipanggil di dalam gsap.context supaya otomatis dibersihkan. */
export function enterPage(kind: PageKind) {
  const s = stage();
  if (!s) return;
  const tl = gsap.timeline({ defaults: { ease: M.ease } });
  tl.set(s, { autoAlpha: 1, x: 0, y: 0 });

  if (kind === 'app') {
    const head = s.querySelector('.page-head');
    if (head) tl.from(head.querySelectorAll('.crumbs, h1, .badge, p, .page-head__actions > *'), { y: 18, autoAlpha: 0, duration: M.enterFast, stagger: 0.05 }, 0);
    tl.from(blocks(s, '.page-head').slice(0, 10), { y: 32, autoAlpha: 0, scale: 0.985, duration: M.enter, stagger: M.stagger, clearProps: 'scale' }, 0.08);
    tl.from(s.querySelectorAll('tbody tr'), { x: -10, autoAlpha: 0, duration: 0.5, stagger: { each: 0.03, amount: 0.35 }, ease: M.easeSoft }, 0.3);
  } else if (kind === 'store') {
    tl.from(s, { x: 32 * direction, duration: 0.55, ease: M.easeSoft }, 0);
    tl.from(blocks(s).slice(0, 10), { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0.05);
  } else if (kind === 'auth') {
    const parts = [...s.children] as HTMLElement[];
    const split = s.matches('.auth') ? parts : [];
    if (split.length === 2) {
      tl.from(split[0], { x: -32, autoAlpha: 0, duration: M.enter }, 0).from(split[1], { x: 48, autoAlpha: 0, duration: 1.1 }, 0.05);
      tl.from(split[0].querySelectorAll('.auth__inner > *'), { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0.15);
    } else {
      tl.from(parts.length ? parts.slice(0, 8) : [s], { y: 24, autoAlpha: 0, scale: 0.98, duration: M.enter, stagger: 0.07, ease: M.spring, clearProps: 'scale' }, 0);
    }
  } else {
    // website & dokumentasi: hero diatur landing.ts, di sini hanya panggung yang muncul halus
    tl.from(s, { y: 12, duration: 0.6, ease: M.easeSoft }, 0);
  }
  if (getDirection() === -1) setDirection(1);
  return tl;
}
