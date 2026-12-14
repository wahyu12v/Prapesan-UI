'use client';

// Orkestrator lapisan gerak: Lenis + transisi halaman + koreografi per jenis halaman.
// Pengguna dengan "kurangi gerakan" tidak memuat apa pun dari sini (konten tampil langsung).
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';
import { gsap, pageKind, reducedMotion, ScrollTrigger } from '@/motion/core';
import { dashboard, onNavLeave } from '@/motion/dashboard';
import { landing } from '@/motion/landing';
import { lockScroll, resetScrollForRoute, startSmoothScroll, stopSmoothScroll } from '@/motion/smooth-scroll';
import { store } from '@/motion/store';
import { enterPage, interceptLinks } from '@/motion/transitions';

const enabled = () => typeof window !== 'undefined' && document.documentElement.classList.contains('mo') && !reducedMotion();

export default function Motion() {
  const pathname = usePathname();
  const router = useRouter();

  // Sekali: smooth scroll, penangkap link, kunci scroll dari menu
  useEffect(() => {
    if (!enabled()) return;
    startSmoothScroll();
    const offLinks = interceptLinks((href) => router.push(href), onNavLeave);
    const onLock = (e: Event) => lockScroll((e as CustomEvent<boolean>).detail);
    document.addEventListener('prapesan:lock', onLock);
    (window as unknown as { __moReady?: boolean }).__moReady = true;
    return () => {
      offLinks();
      document.removeEventListener('prapesan:lock', onLock);
      stopSmoothScroll();
    };
  }, [router]);

  // Setiap rute: posisi scroll, lalu koreografi masuk (sebelum paint supaya tidak berkedip)
  useLayoutEffect(() => {
    if (!enabled()) return;
    resetScrollForRoute();
    const offs: (void | (() => void))[] = [];
    const ctx = gsap.context(() => {
      const kind = pageKind();
      enterPage(kind);
      if (kind === 'site' || kind === 'docs') offs.push(landing());
      if (kind === 'app') dashboard();
      if (kind === 'store') offs.push(store());
    });
    // Ukuran baru setelah font termuat → posisi pemicu scroll akurat
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => {
      alive = false;
      offs.forEach((f) => f?.());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
