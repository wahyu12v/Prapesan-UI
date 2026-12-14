// Daftar & tabel yang benar-benar bisa disaring: cari, tab status, chip kategori, filter status, dan halaman.
import { $, $$, bump } from '@/lib/ui';
import { h, showDialog } from './modal';

type Host = {
  root: HTMLElement;
  items: () => HTMLElement[];
  q: string;
  labels: Map<Element, string>;
  statuses: Set<string>;
  vocab: Set<string>;
  page: number;
  counter?: HTMLElement;
  counterText?: string;
};

const hosts = new WeakMap<HTMLElement, Host>();
const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
const labelOf = (el: Element) => {
  const c = el.cloneNode(true) as Element;
  c.querySelectorAll('.count, svg').forEach((x) => x.remove());
  return norm(c.textContent || '');
};

const ITEM_SEL = 'tbody tr:not(.demo-empty-row), [data-filter-item], .product-grid > *, .list-items > *';
/** Wadah daftar terdekat (kartu/section) yang memuat baris atau kartu item. */
function hostFor(ctrl: Element): Host | null {
  if (ctrl.closest('form, dialog')) return null;
  let el: HTMLElement | null = ctrl.parentElement;
  while (el && el !== document.body) {
    if (el.querySelector(ITEM_SEL)) break;
    if (el.tagName === 'MAIN') return null;
    el = el.parentElement as HTMLElement | null;
  }
  if (!el || el === document.body) return null;
  // satukan ke kartu/section pembungkus supaya cari + tab + chip memakai keadaan yang sama
  el = (el.closest('section, .card') as HTMLElement | null) || el;
  let host = hosts.get(el);
  if (!host) {
    const root = el;
    const items = () => $$(ITEM_SEL, root).filter((x) => !x.matches('.demo-empty, .demo-empty-row'));
    const vocab = new Set(items().flatMap((it) => $$('.badge', it).map((b) => norm(b.textContent || ''))));
    const counter = $$('span', root).find((s) => /^Menampilkan \d/.test(s.textContent || '')) as HTMLElement | undefined;
    host = { root, items, q: '', labels: new Map(), statuses: new Set(), vocab, page: 1, counter, counterText: counter?.textContent || '' };
    hosts.set(el, host);
  }
  return host;
}

function matches(host: Host, it: HTMLElement, label: string) {
  if (!label || label === 'semua') return true;
  const badges = $$('.badge', it).map((b) => norm(b.textContent || ''));
  if (host.vocab.has(label)) return badges.includes(label);
  return norm(it.dataset.filterItem || it.textContent || '').includes(label);
}

export function apply(host: Host) {
  let shown = 0;
  const all = host.items();
  all.forEach((it) => {
    const ok = (!host.q || norm(it.textContent || '').includes(host.q) || norm(it.dataset.filterItem || '').includes(host.q))
      && [...host.labels.values()].every((l) => matches(host, it, l))
      && (!host.statuses.size || $$('.badge', it).some((b) => host.statuses.has(norm(b.textContent || ''))));
    it.hidden = !ok;
    if (ok) shown++;
  });
  // keadaan kosong
  $$('.demo-empty, .demo-empty-row', host.root).forEach((x) => x.remove());
  if (!shown && all.length) {
    const msg = 'Tidak ada data yang cocok. Coba kata kunci atau filter lain.';
    const tbody = $('tbody', host.root);
    if (tbody) {
      const cols = $('thead tr', host.root)?.children.length || 6;
      tbody.append(h('tr', { class: 'demo-empty-row' }, h('td', { colspan: cols, class: 'muted small t-center', text: msg })));
    } else all[all.length - 1].after(h('div', { class: 'demo-empty muted small', text: msg }));
  }
  const filtered = !!(host.q || host.statuses.size || [...host.labels.values()].some((l) => l && l !== 'semua'));
  if (host.counter) host.counter.textContent = filtered ? `Menampilkan ${shown} hasil` : host.counterText!;
}

export function hostOf(el: Element) { return hostFor(el); }

/* ---------- Halaman (simulasi: urutan berganti, penghitung ikut) ---------- */
function goPage(host: Host, pager: HTMLElement, target: HTMLAnchorElement) {
  const nums = $$<HTMLAnchorElement>('a', pager).filter((a) => /^\d+$/.test(a.textContent!.trim()));
  const last = Math.max(...nums.map((a) => +a.textContent!.trim()));
  const label = target.getAttribute('aria-label');
  const page = label === 'Sebelumnya' ? Math.max(1, host.page - 1) : label === 'Berikutnya' ? Math.min(last, host.page + 1) : +target.textContent!.trim();
  if (!page || page === host.page) return;
  const shift = (page - host.page + 99) % 4 + 1;
  host.page = page;
  nums.forEach((a) => { const on = +a.textContent!.trim() === page; a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const items = host.items();
  const parent = items[0]?.parentElement;
  if (parent) for (let i = 0; i < shift; i++) parent.append(items[i]);
  host.root.classList.remove('is-paging'); void host.root.offsetWidth; host.root.classList.add('is-paging');
  if (host.counter && host.counterText) {
    const m = host.counterText.match(/(\d+)–(\d+) dari ([\d.]+)/);
    if (m) {
      const per = +m[2] - +m[1] + 1, total = +m[3].replace(/\./g, '');
      const a = (page - 1) * per + 1, b = Math.min(total, page * per);
      host.counter.textContent = host.counterText = `Menampilkan ${a}–${b} dari ${m[3]}`;
    }
  }
  host.root.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/** Popup filter status (dipakai tombol "Filter"). */
export function openFilter(btn: HTMLElement) {
  const host = hostFor(btn);
  if (!host) return;
  const list = h('div', { class: 'stack gap-2' });
  [...host.vocab].forEach((v) => {
    const id = `flt-${v.replace(/\W+/g, '-')}`;
    const pretty = $$('.badge', host.root).find((b) => norm(b.textContent || '') === v)?.textContent?.trim() || v;
    list.append(h('label', { class: 'check', for: id }, h('input', { type: 'checkbox', id, value: v, checked: host.statuses.has(v) }), h('span', { text: pretty })));
  });
  showDialog({
    title: 'Filter status', desc: 'Tampilkan hanya data dengan status berikut.', size: 'sm', body: list,
    actions: [
      { label: 'Reset', kind: 'secondary', onClick: () => { host.statuses.clear(); done(); } },
      { label: 'Terapkan', onClick: () => { host.statuses = new Set($$<HTMLInputElement>('input:checked', list).map((i) => i.value)); done(); } },
    ],
  });
  function done() {
    apply(host!);
    const span = $('span:last-child', btn) || btn;
    span.textContent = host!.statuses.size ? `Filter · ${host!.statuses.size}` : 'Filter';
    btn.classList.toggle('is-active', host!.statuses.size > 0);
    bump(btn);
  }
}

/** Pasang semua penyaring generik di halaman. Mengembalikan fungsi bersih-bersih. */
export function bindLists(signal: AbortSignal) {
  const on = { signal };
  // Pencarian
  $$<HTMLInputElement>('main input[type=search]').forEach((input) => {
    const host = hostFor(input);
    if (!host) return;
    input.addEventListener('input', () => { host.q = norm(input.value); apply(host); }, on);
  });
  // Chip kategori/status (hanya grup yang memang menyaring sesuatu)
  $$('main [data-chip-group="single"]').forEach((g) => {
    const host = hostFor(g);
    if (!host) return;
    const chips = $$('.chip', g);
    const useful = chips.some((c) => labelOf(c) !== 'semua' && host.items().some((it) => matches(host, it, labelOf(c))));
    if (!useful) return;
    g.addEventListener('click', (e) => {
      const c = (e.target as Element).closest('.chip');
      if (!c) return;
      host.labels.set(g, labelOf(c)); host.page = 1; apply(host);
    }, on);
  });
  // Tab status yang panelnya hanya contoh statis → saring tabel di panel pertama
  $$('main [data-tabs]').forEach((g) => {
    const tabs = $$('[role="tab"]', g);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') || ''));
    if (!panels[1] || !/contoh statis/i.test(panels[1].textContent || '')) return;
    const first = panels[0]!;
    const host = hostFor(first.querySelector('tbody tr') || first);
    if (!host) return;
    tabs.forEach((t) => t.addEventListener('click', () => {
      // setelah handler tab bawaan (Interactions) selesai menyembunyikan panel
      setTimeout(() => panels.forEach((p, i) => { if (p) p.hidden = i !== 0; }));
      host.labels.set(g, labelOf(t)); apply(host);
    }, on));
  });
  // Halaman
  $$('main .pager').forEach((pager) => {
    const host = hostFor(pager);
    pager.addEventListener('click', (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a');
      if (!a) return;
      e.preventDefault();
      if (host) goPage(host, pager, a);
    }, on);
  });
  // Segmented (periode laporan, dsb.)
  $$('main .segmented').forEach((seg) => seg.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    if (!b) return;
    $$('button', seg).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    seg.dispatchEvent(new CustomEvent('prapesan:segment', { bubbles: true, detail: labelOf(b) }));
  }, on));
}
