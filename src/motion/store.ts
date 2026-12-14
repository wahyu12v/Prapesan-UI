// Portal reseller: kartu produk muncul bergelombang, dan "terbang ke keranjang" saat menambah produk.
import { $$, gsap, M, ScrollTrigger } from './core';

function visible(el: Element) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
}

function bounce(badge: Element) {
  const b = badge as HTMLElement; // data-next: jumlah baris keranjang yang sebenarnya (diisi mesin demo)
  b.textContent = b.dataset.next ?? String((parseInt(b.textContent || '0', 10) || 0) + 1);
  gsap.fromTo(badge, { scale: 1 }, { keyframes: [{ scale: 1.45, duration: 0.14, ease: 'power2.out' }, { scale: 1, duration: 0.6, ease: 'elastic.out(1.2, 0.35)' }] });
}

/** Salinan gambar produk melengkung ke ikon keranjang yang terlihat, lalu badge memantul. */
function flyToCart(e: Event) {
  const source = (e as CustomEvent<{ source: Element }>).detail?.source;
  const img = document.querySelector<HTMLImageElement>('.pdp__img img, .product-card img');
  const cart = $$('a[href="/toko/keranjang"]').find(visible);
  const badges = $$('a[href="/toko/keranjang"] .count');
  if (!img || !cart || !source) return; // biarkan Interactions menambah badge sendiri
  e.preventDefault();

  const from = img.getBoundingClientRect(), to = cart.getBoundingClientRect();
  const size = Math.min(from.width, 120);
  const ghost = img.cloneNode() as HTMLImageElement;
  ghost.alt = '';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.className = 'fly-ghost';
  Object.assign(ghost.style, { left: `${from.left + from.width / 2 - size / 2}px`, top: `${from.top + from.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.append(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const done = () => { ghost.remove(); badges.forEach(bounce); gsap.fromTo(cart, { y: 0 }, { y: -3, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out' }); };
  gsap.timeline({ onComplete: done })
    .fromTo(ghost, { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.22, ease: M.spring })
    .to(ghost, { x: dx, duration: 0.75, ease: 'power1.inOut' }, '>-0.02')
    .to(ghost, { y: dy, duration: 0.75, ease: 'back.in(1.4)' }, '<')
    .to(ghost, { scale: 0.18, rotate: 18, duration: 0.75, ease: 'power2.in' }, '<')
    .to(ghost, { autoAlpha: 0, duration: 0.12 }, '>-0.12');
}

/** Kartu produk & item daftar di bawah layar muncul saat di-scroll. */
function reveals() {
  const items = $$('.store-main .product-card, .store-main .grid > .card').filter((el) => el.getBoundingClientRect().top > innerHeight);
  if (!items.length) return;
  gsap.set(items, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(items, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, ease: M.ease, stagger: 0.07, overwrite: true }) });
}

export function store() {
  reveals();
  document.addEventListener('prapesan:cart', flyToCart);
  return () => document.removeEventListener('prapesan:cart', flyToCart);
}
