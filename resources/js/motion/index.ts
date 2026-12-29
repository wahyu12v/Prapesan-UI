// Orkestrator lapisan gerak: transisi halaman + koreografi per jenis halaman.
// Pengguna dengan "kurangi gerakan" tidak menjalankan apa pun dari sini (konten tampil langsung).
import { gsap, pageKind, reducedMotion, ScrollTrigger, softEntry } from './core';
import { dashboard } from './dashboard';
import { landing } from './landing';
import { store } from './store';
import { enterPage, watchLinks } from './transitions';

export function startMotion() {
  if (!document.documentElement.classList.contains('mo') || reducedMotion()) return;
  (window as unknown as { __moReady?: boolean }).__moReady = true;

  watchLinks();
  document.addEventListener('prapesan:swap', () => ScrollTrigger.refresh());

  const kind = pageKind();
  gsap.context(() => {
    if (!softEntry()) enterPage(kind);
    if (kind === 'site' || kind === 'docs') landing();
    if (kind === 'app') dashboard();
    if (kind === 'store') store();
  });
  // Ukuran baru setelah font termuat, supaya posisi pemicu scroll akurat
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
