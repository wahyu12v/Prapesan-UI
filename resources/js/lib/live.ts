// Bagian halaman yang diperbarui tanpa muat ulang. Server tetap satu-satunya sumber HTML: halaman yang sama
// diminta lagi, lalu elemen [data-part] dengan nama yang sama ditukar isinya.
//   main, sidebar, store-nav, tabbar  diperbarui setelah data berubah (refresh)
//   list…                              diperbarui saat mencari, menyaring, atau pindah halaman (load)
import { $, $$, bump, toast } from './ui';
import { h, showDialog } from './dialog';

const PAGE_PARTS = ['main', 'sidebar', 'store-nav', 'tabbar'];
let request: AbortController | null = null;

/** Batalkan permintaan halaman sebelumnya; hanya yang terakhir boleh mengubah layar. */
export function takeTurn() {
  request?.abort();
  request = new AbortController();
  return request.signal;
}

/** Tukar isi bagian bernama sama. Semua ditukar dulu, baru interaksinya dipasang. */
export function swapParts(doc: Document, wanted: (name: string) => boolean) {
  $$('[data-part]').filter((el) => wanted(el.dataset.part!)).filter((el) => {
    const next = $(`[data-part="${el.dataset.part}"]`, doc);
    if (next) el.replaceChildren(...next.childNodes);
    return next;
  }).forEach((el) => document.dispatchEvent(new CustomEvent('prapesan:swap', { detail: el })));
}

async function swap(url: string, wanted: (name: string) => boolean) {
  const signal = takeTurn();
  const res = await fetch(url, { headers: { Accept: 'text/html' }, signal });
  if (!res.ok || res.redirected) { location.assign(url); return; }
  const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
  if (signal.aborted) return;
  swapParts(doc, wanted);
}

const ignoreAbort = (error: unknown) => {
  if ((error as Error).name !== 'AbortError') toast({ title: 'Data gagal dimuat', desc: 'Periksa koneksi lalu coba lagi.', tone: 'danger' });
};

/** Ambil ulang isi halaman setelah data berubah di server. */
export const refresh = () => swap(location.href, (name) => PAGE_PARTS.includes(name)).catch(ignoreAbort);

/** Muat daftar dengan alamat baru; alamat di browser ikut berubah supaya bisa dibagikan atau dimuat ulang. */
export async function load(url: URL, scroll = false) {
  history.replaceState(null, '', url);
  await swap(url.href, (name) => name.startsWith('list')).catch(ignoreAbort);
  const list = $('[data-part="list"]');
  if (!list) return;
  list.classList.remove('is-paging'); void list.offsetWidth; list.classList.add('is-paging');
  if (scroll) (list.closest('.card') ?? list).scrollIntoView({ block: 'start', behavior: 'smooth' });
}

export function setParams(params: Record<string, string>) {
  const url = new URL(location.href);
  Object.entries(params).forEach(([key, value]) => { if (value) url.searchParams.set(key, value); else url.searchParams.delete(key); });
  url.searchParams.delete('page');
  return load(url);
}

/** Popup filter status. Pilihannya dari data-options tombol. */
export function openFilter(btn: HTMLElement) {
  const chosen = new Set((new URL(location.href).searchParams.get('statuses') ?? '').split(',').filter(Boolean));
  const list = h('div', { class: 'stack gap-2' });
  (JSON.parse(btn.dataset.options!) as string[]).forEach((status, i) => {
    const id = `flt-${i}`;
    list.append(h('label', { class: 'check', for: id }, h('input', { type: 'checkbox', id, value: status, checked: chosen.has(status) }), h('span', { text: status })));
  });
  const apply = (statuses: string[]) => {
    setParams({ statuses: statuses.join(',') });
    ($('span', btn) || btn).textContent = statuses.length ? `Filter · ${statuses.length}` : 'Filter';
    btn.classList.toggle('is-active', statuses.length > 0);
    bump(btn);
  };
  showDialog({
    title: 'Filter status', desc: 'Tampilkan hanya data dengan status berikut.', size: 'sm', body: list,
    actions: [
      { label: 'Reset', kind: 'secondary', onClick: () => apply([]) },
      { label: 'Terapkan', onClick: () => apply($$<HTMLInputElement>('input:checked', list).map((i) => i.value)) },
    ],
  });
}

/** Pencarian [data-param], tombol [data-param][data-value], dan tautan halaman (.pager). */
export function startLists() {
  let timer: ReturnType<typeof setTimeout>;
  document.addEventListener('input', (e) => {
    const input = (e.target as Element).closest<HTMLInputElement>('input[data-param]');
    if (!input) return;
    clearTimeout(timer);
    timer = setTimeout(() => { if (input.isConnected) setParams({ [input.dataset.param!]: input.value.trim() }); }, 250);
  });
  document.addEventListener('click', (e) => {
    const target = e.target as Element;
    const button = target.closest<HTMLElement>('button[data-param]');
    if (button) { setParams({ ...Object.fromEntries((button.dataset.clear ?? '').split(',').filter(Boolean).map((k) => [k, ''])), [button.dataset.param!]: button.dataset.value ?? '' }); return; }
    const page = target.closest<HTMLAnchorElement>('.pager a');
    if (page?.closest('[data-part]')) { e.preventDefault(); load(new URL(page.href), true); }
  });
}
