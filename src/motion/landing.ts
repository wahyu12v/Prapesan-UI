// Website publik & dokumentasi: hero, reveal per section, marquee, parallax, magnetik, sorotan.
import { $, $$, finePointer, gsap, M, ScrollTrigger, SplitText } from './core';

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
  const copy = $('.hero__grid > .stack', h);
  const h1 = $('h1', h);
  const tl = gsap.timeline({ defaults: { ease: M.ease } });
  if (copy) tl.from([...copy.children].filter((c) => c !== h1), { y: 26, autoAlpha: 0, duration: 1, stagger: 0.09 }, 0.35);
  if (h1) {
    SplitText.create(h1, {
      // Per kata (bukan per baris): stabilo tetap satu span, pemenggalan baris persis seperti teks asli
      type: 'words', mask: 'words', wordsClass: 'split-word', aria: 'auto', autoSplit: true,
      onSplit: (self) => {
        const t = gsap.timeline({ defaults: { ease: M.ease }, delay: 0.05 });
        t.from(self.words, { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.045 }, 0);
        const marks = $$('.mark', h1); // stabilo bisa terpecah per baris
        if (marks.length) t.fromTo(marks, { backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%', duration: 0.9, ease: 'power3.inOut' }, 0.7);
        return t;
      },
    });
  }
  // Kartu visual: muncul dengan pegas, lalu melayang pelan & bereaksi ke kursor
  const floats = $$('.hero__visual .float', h);
  tl.from(floats, { y: 70, autoAlpha: 0, scale: 0.9, rotate: (i) => [-3, 2.5, -2, 3][i % 4], duration: 1.1, stagger: 0.12, ease: 'back.out(1.3)' }, 0.25);
  floats.forEach((f, i) => {
    gsap.to(f, { y: i % 2 ? 10 : -10, rotate: i % 2 ? 0.6 : -0.6, duration: 3.2 + i * 0.7, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.4 + i * 0.2 });
  });
  const visual = $('.hero__visual', h);
  if (visual) {
    gsap.to(visual, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
    if (finePointer()) {
      const movers = floats.map((f, i) => ({ x: gsap.quickTo(f, 'x', { duration: 0.9, ease: 'power3.out' }), d: [14, -20, 26, -10][i % 4] }));
      const onMove = (e: PointerEvent) => {
        const r = h.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        movers.forEach((m) => m.x(nx * m.d));
      };
      h.addEventListener('pointermove', onMove);
      return () => h.removeEventListener('pointermove', onMove);
    }
  }
}

function sections() {
  $$('.section-head, .doc-section > div:first-child').forEach((head) => {
    const title = $('h1, h2', head);
    const rest = [...head.children].filter((c) => c !== title);
    if (title) splitRise(title, 0.08, head);
    gsap.from(rest, { y: 18, autoAlpha: 0, duration: 0.9, ease: M.ease, stagger: 0.08, scrollTrigger: { trigger: head, start: 'top 85%', once: true } });
  });

  // Kartu & blok konten masuk bergelombang saat terlihat
  const items = $$('.section .grid > *, .section .faq > details, .section .container > .card, .section .container > .row, .doc-section > :not(:first-child)')
    .filter((el) => !el.closest('.hero') && !el.closest('.section-head'));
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

/** Deretan logo menjadi marquee tanpa ujung (berhenti saat hover; salinan disembunyikan dari pembaca layar). */
function marquee() {
  const row = $('.logos');
  if (!row) return;
  // Struktur dibangun sekali; tween dibuat ulang setiap kali efek dijalankan (dev/StrictMode menjalankannya dua kali)
  let [track, clone] = $$('.logos__track', row);
  if (!track) {
    track = document.createElement('div');
    track.className = 'logos__track';
    track.append(...row.childNodes);
    clone = track.cloneNode(true) as HTMLElement;
    clone.setAttribute('aria-hidden', 'true');
    row.classList.add('is-marquee');
    row.append(track, clone);
  }
  const tween = gsap.to([track, clone], { xPercent: -100, duration: 28, ease: 'none', repeat: -1 });
  const slow = () => gsap.to(tween, { timeScale: 0.15, duration: 0.6 });
  const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6 });
  row.addEventListener('mouseenter', slow);
  row.addEventListener('mouseleave', resume);
  return () => { row.removeEventListener('mouseenter', slow); row.removeEventListener('mouseleave', resume); };
}

/** Tombol utama besar sedikit "tertarik" ke kursor (maks. 2 per layar). */
function magnetic() {
  if (!finePointer()) return;
  const offs: (() => void)[] = [];
  $$('.hero .btn--lg, .cta-band .btn--lg').forEach((b) => {
    const x = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const move = (e: PointerEvent) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.3); };
    const leave = () => { x(0); y(0); };
    b.addEventListener('pointermove', move); b.addEventListener('pointerleave', leave);
    offs.push(() => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); });
  });
  return () => offs.forEach((f) => f());
}

/** Kartu gelap: sorotan cahaya emas mengikuti kursor. */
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
  const offs = [hero(), magnetic(), spotlight(), marquee()];
  sections();
  smartHeader();
  return () => offs.forEach((f) => f?.());
}
