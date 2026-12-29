// Dashboard owner: grafik tumbuh, progres terisi, angka berjalan.
import { $, $$, countUp, gsap, M, softEntry } from './core';

function data() {
  const tl = gsap.timeline({ delay: 0.25 });
  tl.from($$('#konten .chart__bar'), { scaleY: 0, transformOrigin: 'center bottom', duration: 1.1, ease: 'elastic.out(1, 0.75)', stagger: 0.05 }, 0.1);
  tl.from($$('#konten .progress__bar'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'power3.out', stagger: 0.06 }, 0.15);
  $$('[data-countup]').forEach((el, i) => tl.add(countUp(el), 0.1 + i * 0.06));
  return tl;
}

const INTRO = 'prapesan-nav-intro';
function navIntro() {
  if (sessionStorage.getItem(INTRO)) return;
  sessionStorage.setItem(INTRO, '1'); // daftar menu hanya dianimasikan saat pertama kali dashboard dibuka
  gsap.from($$('.sidebar__nav .nav-item'), { x: -10, autoAlpha: 0, duration: 0.6, stagger: 0.025, ease: M.easeSoft, clearProps: 'transform,opacity,visibility' });
}

export function dashboard() {
  navIntro();
  if (!softEntry()) data();
}
