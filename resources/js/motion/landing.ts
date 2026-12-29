// Website publik & dokumentasi: hero, reveal per section, marquee, parallax, magnetik, sorotan.
import { $, $$, finePointer, gsap, M, ScrollTrigger, softEntry, SplitText } from './core';

/** Judul dibuka per baris dari balik "masker" (line mask), kata naik berurutan. */
function splitRise(el: Element, delay = 0, trigger?: Element) {
  // autoSplit: dipecah ulang saat font selesai dimuat / lebar berubah, supaya pemenggalan baris sama dengan desain
  SplitText.create(el, {
    type: 'lines,words', mask: 'lines', linesClass: 'split-line', aria: 'auto', autoSplit: true,
    onSplit: (self) => gsap.from(self.words, {
      yPercent: 115, rotate: 3, duration: 1.1, ease: M.ease, stagger: 0.035, delay,
      scrollTrigger: trigger ? { trigger, start: 'top 82%', once: true } : undefined,
    }),
  });
}

function hero() {
  const h = $('.hero');
  if (!h) return;
  const copy = $('.lp-hero__copy', h);
  const h1 = $('h1', h);
  const tl = gsap.timeline({ defaults: { ease: M.ease } });
  if (copy) tl.from([...copy.children].filter((c) => c !== h1), { y: 26, autoAlpha: 0, duration: 1, stagger: 0.09 }, 0.35);
  if (h1) {
    SplitText.create(h1, {
      // Per kata (bukan per baris): .mark tetap satu span, pemenggalan baris persis seperti teks asli
      type: 'words', mask: 'words', wordsClass: 'split-word', aria: 'auto', autoSplit: true,
      onSplit: (self) => {
        return gsap.from(self.words, { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.045, ease: M.ease, delay: 0.05 });
      },
    });
  }
  // Layar aplikasi naik dari bawah panel, HP menyusul, lalu dua objek 3D melayang pelan
  const shot = $('.lp-hero__shot', h), phone = $('.lp-hero__phone', h), objects = $$('.lp-hero__obj', h);
  if (shot) tl.from(shot, { y: 90, autoAlpha: 0, duration: 1.3 }, 0.3);
  if (phone) tl.from(phone, { y: 120, autoAlpha: 0, duration: 1.2 }, 0.55);
  if (!objects.length) return;
  tl.from(objects, { y: 40, autoAlpha: 0, scale: 0.85, duration: 1.1, stagger: 0.12 }, 0.5);
  objects.forEach((o, i) => gsap.to(o, { yPercent: i ? 6 : -6, duration: 3.6 + i * 0.8, ease: 'sine.inOut', repeat: -1, yoyo: true }));
}

function sections() {
  // Yang sudah terlihat saat halaman berganti dibiarkan; hanya isi di bawah layar yang masuk saat digulir
  const waits = (el: Element) => !softEntry() || el.getBoundingClientRect().top > innerHeight;
  $$('.section-head, .doc-section > div:first-child').filter(waits).forEach((head) => {
    const title = $('h1, h2', head);
    const rest = [...head.children].filter((c) => c !== title);
    if (title) splitRise(title, 0.08, head);
    gsap.from(rest, { y: 18, autoAlpha: 0, duration: 0.9, ease: M.ease, stagger: 0.08, scrollTrigger: { trigger: head, start: 'top 85%', once: true } });
  });

  // Kartu & blok konten masuk bergelombang saat terlihat
  const items = $$('.section .grid > *, .lp-chat__grid > *, .lp-bento > *, .lp-who__list > *, .lp-flow__grid, .section .faq > details, .section .container > .card, .section .container > .row, .doc-section > :not(:first-child)')
    .filter((el) => !el.closest('.hero') && !el.closest('.section-head') && waits(el));
  gsap.set(items, { autoAlpha: 0, y: 56, scale: 0.97 });
  ScrollTrigger.batch(items, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, {
      autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: M.ease, stagger: 0.09, overwrite: true, clearProps: 'scale',
      onStart() { batch.forEach((el) => fillBars(el as Element)); },
    }),
  });
}

/** Progress & grafik di dalam blok terisi ketika bloknya muncul. */
function fillBars(root: Element) {
  gsap.from(root.querySelectorAll('.progress__bar'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'power3.out', delay: 0.25 });
  gsap.from(root.querySelectorAll('.chart__bar'), { scaleY: 0, transformOrigin: 'center bottom', duration: 1, ease: M.spring, stagger: 0.05, delay: 0.2 });
}

/** Kartu gelap: sorotan cahaya mengikuti kursor. */
function spotlight() {
  if (!finePointer()) return;
  const cards = $$('#konten .card--dark');
  const move = (e: PointerEvent) => {
    const c = e.currentTarget as HTMLElement, r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  cards.forEach((c) => { c.classList.add('has-spotlight'); c.addEventListener('pointermove', move); });
  return () => cards.forEach((c) => c.removeEventListener('pointermove', move));
}

/** Header: sembunyi saat scroll turun, muncul saat naik; garis progres baca di bawahnya. */
function smartHeader() {
  const header = $('.site-header');
  if (!header) return;
  let bar = $('.scroll-progress', header);
  if (!bar) { bar = document.createElement('span'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true'); header.append(bar); }
  gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  const slide = gsap.to(header, { yPercent: -100, duration: 0.35, ease: M.easeSoft, paused: true });
  let hidden = false;
  header.classList.toggle('is-scrolled', scrollY > 8);
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (st) => {
      header.classList.toggle('is-scrolled', st.scroll() > 8);
      const hide = st.direction === 1 && st.scroll() > 360 && !$('.mobile-menu.is-open') && !header.contains(document.activeElement);
      if (hide === hidden) return;
      hidden = hide;
      if (hide) slide.play(); else slide.reverse();
    },
  });
}

export function landing() {
  const offs = [softEntry() ? undefined : hero(), spotlight()];
  sections();
  smartHeader();
  return () => offs.forEach((f) => f?.());
}
