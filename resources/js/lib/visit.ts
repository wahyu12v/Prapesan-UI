// Pindah halaman di dalam dashboard tanpa memuat ulang dokumen. Halaman tujuan tetap dirender server;
// yang ditukar hanya isi, dialog, dan bilah bawah. Sidebar tidak diganti, jadi sorotan menunya bergerak tanpa jeda.
// Kalau tujuan bukan halaman dashboard atau server menjawab lain, browser memuatnya seperti tautan biasa.
import { swapParts, takeTurn } from './live';
import { $, $$, closeDialog, reduced, toast } from './ui';

const SKIP = '[data-open],[data-close],[data-toast],[data-copy],[data-loading],[data-act],[target],[download],.pager a';
const EASE = 'cubic-bezier(.22,1,.36,1)';
const PARTS = ['main', 'modals', 'tabbar'];

const scrolls = new Map<string, number>();
const key = (url: URL | Location) => url.pathname + url.search;
let shown = key(location);
let early: { url: string; at: number; page: Promise<Response> } | null = null;

const fetchPage = (url: string, signal?: AbortSignal) => fetch(url, { headers: { Accept: 'text/html' }, signal });
/** Tunggu satu frame tergambar, supaya gerakan sorotan sudah berjalan sebelum isi yang berat ditukar. */
const painted = () => new Promise<void>((done) => { requestAnimationFrame(() => setTimeout(done)); setTimeout(done, 100); });

function inDashboard(url: URL) {
  return !!$('.app') && url.origin === location.origin && /^\/app(\/|$)/.test(url.pathname) && !url.pathname.endsWith('/ekspor');
}

function linkFrom(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!a || a.matches(SKIP) || a.getAttribute('href')!.startsWith('#')) return null;
  const url = new URL(a.href);
  return inDashboard(url) && !url.hash ? url : null;
}

/** Pindahkan sorotan biru ke menu lain; meluncur dari tempatnya sekarang, termasuk bila sedang bergerak. */
function highlight(item: HTMLElement | null) {
  const pill = $('.sidebar__nav .nav-pill');
  $$('.sidebar__nav .nav-item[aria-current]').forEach((n) => { if (n !== item) n.removeAttribute('aria-current'); });
  if (pill) pill.hidden = !item;
  if (!item) return;
  item.setAttribute('aria-current', 'page');
  if (!pill || pill.parentElement === item) return;
  const from = pill.getBoundingClientRect();
  pill.getAnimations().forEach((a) => a.cancel());
  item.prepend(pill);
  if (reduced() || !from.height) return;
  const to = pill.getBoundingClientRect();
  pill.animate({ translate: [`${from.left - to.left}px ${from.top - to.top}px`, '0 0'] }, { duration: 420, easing: EASE });
}

const menuFor = (path: string) => $$<HTMLAnchorElement>('.sidebar__nav .nav-item').find((a) => new URL(a.href).pathname === path) ?? null;

/** Menu aktif dan angka di sidebar mengikuti halaman yang baru datang. */
function syncSidebar(doc: Document) {
  const active = $<HTMLAnchorElement>('.sidebar__nav .nav-item[aria-current]', doc);
  highlight(active && menuFor(new URL(active.href, location.href).pathname));
  $$<HTMLAnchorElement>('.sidebar__nav .nav-item', doc).forEach((next) => {
    const item = menuFor(new URL(next.href, location.href).pathname);
    const count = $('.count', next), old = item && $('.count', item);
    if (old && count) old.textContent = count.textContent;
    else if (old) old.remove();
    else if (item && count) item.append(count);
  });
}

async function visit(url: URL, back = false) {
  const signal = takeTurn();
  const bar = $('.nav-progress');
  scrolls.set(shown, scrollY);
  document.dispatchEvent(new Event('prapesan:visit')); // menu HP menutup diri
  $$<HTMLDialogElement>('dialog[open]').forEach(closeDialog);
  $$('details.dropdown[open]').forEach((d) => d.removeAttribute('open'));
  const item = menuFor(url.pathname);
  if (item) highlight(item);
  bar?.classList.add('is-on');
  try {
    const ready = early?.url === url.href && Date.now() - early.at < 5000 ? early.page : fetchPage(url.href, signal);
    early = null;
    const [res] = await Promise.all([ready, painted()]);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    if (signal.aborted) return;
    if (!res.ok || res.redirected || !$('.app', doc)) { location.assign(url); return; }

    if (!back) history.pushState(null, '', url);
    history.scrollRestoration = 'manual';
    shown = key(url);
    document.title = doc.title;
    syncSidebar(doc);
    swapParts(doc, (name) => PARTS.includes(name));
    scrollTo({ top: back ? scrolls.get(shown) ?? 0 : 0, behavior: 'instant' });

    const main = $('main')!;
    if (!reduced()) main.animate({ opacity: [0, 1], translate: ['0 10px', '0 0'] }, { duration: 320, easing: EASE });
    if (document.activeElement === document.body) { main.tabIndex = -1; main.focus({ preventScroll: true }); }
    const flashed = doc.getElementById('flash-toast');
    if (flashed) toast(JSON.parse(flashed.textContent!));
  } catch (error) {
    if ((error as Error).name !== 'AbortError' && !signal.aborted) location.assign(url);
  } finally {
    if (!signal.aborted) bar?.classList.remove('is-on');
  }
}

/** Buka alamat: di dalam dashboard tanpa muat ulang, selain itu seperti biasa. */
export function go(address: string) {
  const url = new URL(address, location.href);
  if (inDashboard(url)) visit(url); else location.assign(url);
}

export function startVisits() {
  if (!$('.app')) return;
  // Halaman mulai diambil saat tombol mouse ditekan, sebelum dilepas
  document.addEventListener('pointerdown', (e) => {
    const url = e.pointerType === 'mouse' ? linkFrom(e) : null;
    if (!url || key(url) === key(location)) return;
    const page = fetchPage(url.href);
    page.catch(() => undefined);
    early = { url: url.href, at: Date.now(), page };
  });
  document.addEventListener('click', (e) => {
    const url = e.defaultPrevented ? null : linkFrom(e);
    if (!url) return;
    e.preventDefault();
    visit(url, key(url) === key(location)); // alamat sama: isi disegarkan tanpa menambah riwayat
  });
  window.addEventListener('popstate', () => { if (key(location) !== shown) visit(new URL(location.href), true); });
  // Muat ulang dan kembali dari situs lain tetap memakai posisi gulir bawaan browser
  window.addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
}
