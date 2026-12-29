// Dashboard owner: grafik tumbuh, progres terisi, angka berjalan, dan "pill" navigasi sidebar yang meluncur.
import { $, $$, countUp, gsap, M, softEntry } from './core';

function data() {
  const tl = gsap.timeline({ delay: 0.25 });
  tl.from($$('#konten .chart__bar'), { scaleY: 0, transformOrigin: 'center bottom', duration: 1.1, ease: 'elastic.out(1, 0.75)', stagger: 0.05 }, 0.1);
  tl.from($$('#konten .progress__bar'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'power3.out', stagger: 0.06 }, 0.15);
  $$('[data-countup]').forEach((el, i) => tl.add(countUp(el), 0.1 + i * 0.06));
  return tl;
}

/** Pill navigasi: satu latar yang bergeser ke item aktif, bukan latar yang "melompat". */
const NAV = '.sidebar nav';
function placePill(pill: HTMLElement, item: Element | null, animate: boolean) {
  const nav = pill.parentElement!;
  if (!item || item.closest('.sidebar__foot') || !nav.contains(item)) {
    gsap.to(pill, { autoAlpha: 0, duration: 0.15 });
    return;
  }
  const n = nav.getBoundingClientRect(), r = item.getBoundingClientRect();
  const to = { y: r.top - n.top + nav.scrollTop, height: r.height, autoAlpha: 1 };
  if (animate) gsap.to(pill, { ...to, duration: 0.5, ease: 'expo.out', overwrite: true });
  else gsap.set(pill, to);
}

const INTRO = 'prapesan-nav-intro';
function navPill() {
  const nav = $(NAV);
  if (!nav) return;
  let pill = $<HTMLElement>('.nav-pill', nav);
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'nav-pill';
    pill.setAttribute('aria-hidden', 'true');
    nav.append(pill); // di akhir: tidak mengganggu urutan menu
  }
  nav.classList.add('has-pill');
  placePill(pill, $('.nav-item[aria-current="page"]', nav), false);
  if (sessionStorage.getItem(INTRO)) return;
  sessionStorage.setItem(INTRO, '1'); // daftar menu hanya dianimasikan saat pertama kali dashboard dibuka
  gsap.from($$('.nav-item', nav), { x: -10, autoAlpha: 0, duration: 0.6, stagger: 0.025, ease: M.easeSoft, clearProps: 'transform,opacity,visibility' });
}

/** Dipanggil saat link sidebar diklik: pill meluncur ke tujuan selagi halaman keluar. */
export function onNavLeave(a: HTMLAnchorElement) {
  if (!a.matches('.nav-item')) return;
  const pill = $<HTMLElement>(`${NAV} .nav-pill`);
  $$('.sidebar .nav-item[aria-current]').forEach((n) => n.removeAttribute('aria-current'));
  a.setAttribute('aria-current', 'page');
  if (pill) placePill(pill, a, true);
}

/** Dipanggil lagi setelah isi sidebar diperbarui dari server. */
export { navPill };

export function dashboard() {
  navPill();
  if (!softEntry()) data();
}
