// Inti lapisan gerak: registrasi GSAP, token durasi/easing, util kecil.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
// Selektor yang sama dipakai di semua halaman; halaman tanpa elemen itu bukan kesalahan
gsap.config({ nullTargetWarn: false });

/** Token gerak bersama. Masuk = deselerasi panjang, keluar = akselerasi singkat (~60% durasi masuk). */
export const M = {
  enter: 0.9,
  enterFast: 0.6,
  exit: 0.14,
  stagger: 0.06,
  ease: 'expo.out',
  easeSoft: 'power3.out',
  easeExit: 'power2.in',
  spring: 'back.out(1.6)',
} as const;

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Datang dari halaman lain di situs ini: browser sudah menganimasikan pergantiannya, isi tidak perlu masuk ulang. */
export const softEntry = () => document.documentElement.classList.contains('soft');
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

export const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

/** Elemen panggung halaman: <main> (disembunyikan CSS `html.mo main` sampai animasi masuk berjalan). */
export const stage = () => $('main');

export type PageKind = 'site' | 'app' | 'store' | 'auth' | 'docs';
export function pageKind(): PageKind {
  if ($('.app')) return 'app';
  if ($('.store')) return 'store';
  if ($('.site-header') && $('#konten')) return 'site';
  if ($('.site-header')) return 'docs';
  return 'auth';
}

/** Angka berjalan untuk [data-countup] (format id-ID, prefix/suffix/decimals). */
export function countUp(el: HTMLElement, delay = 0) {
  const to = parseFloat(el.dataset.countup || '0');
  const dec = +(el.dataset.decimals || 0);
  const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  const fmt = (n: number) => pre + n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
  const o = { v: 0 };
  return gsap.to(o, { v: to, duration: 1.4, delay, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); }, onComplete: () => { el.textContent = fmt(to); } });
}

export { gsap, ScrollTrigger, SplitText };
