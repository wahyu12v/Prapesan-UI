// Sesi PO: tambah produk, tutup PO, dan susun sesi baru.
import { $, $$, flash, rp, toast } from '../lib/ui';
import { formDialog, h, showDialog } from '../lib/dialog';
import { send } from '../lib/http';
import { refresh } from '../lib/live';
import { fail, register } from './actions';

type Option = { slug: string; name: string; img: string; meta: string; price: number };
const options = (): Option[] => JSON.parse($('#data-produk')!.textContent!);

function pickProducts() {
  const have = $$<HTMLElement>('[data-session-products] tr').map((tr) => tr.dataset.slug);
  const all = options();
  const search = h('input', { class: 'input', type: 'search', placeholder: 'Cari produk…', 'aria-label': 'Cari produk' }) as HTMLInputElement;
  const list = h('div', { class: 'stack gap-2', style: 'max-height:46vh;overflow:auto' });
  const picked = new Set<string>();
  const render = () => {
    const q = search.value.trim().toLowerCase();
    // Katalog bisa ribuan; cukup tampilkan 30 teratas, sisanya lewat pencarian
    list.replaceChildren(...all.filter((p) => !q || p.name.toLowerCase().includes(q)).slice(0, 30).map((p) => h('label', { class: 'option-card row gap-3', style: 'flex-direction:row;align-items:center' },
      h('input', { type: 'checkbox', value: p.slug, checked: picked.has(p.slug) || have.includes(p.slug), disabled: have.includes(p.slug) }),
      h('img', { class: 'thumb', src: p.img, alt: '', width: 40, height: 40 }),
      h('span', { class: 'stack grow' }, h('span', { class: 'semibold small', text: p.name }), h('span', { class: 'xs subtle', text: `${p.meta} · ${rp(p.price)}` })))));
  };
  search.addEventListener('input', render);
  list.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.checked) picked.add(i.value); else picked.delete(i.value); });
  render();
  showDialog({
    title: 'Pilih produk', desc: 'Centang produk yang dijual di sesi ini.', body: h('div', { class: 'stack gap-3' }, search, list),
    actions: [{ label: 'Batal', kind: 'secondary' }, { label: 'Tambahkan', onClick: () => {
      const template = $<HTMLTemplateElement>('#row-produk')!;
      picked.forEach((slug) => {
        const p = all.find((x) => x.slug === slug)!;
        const tr = (template.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLTableRowElement;
        tr.dataset.slug = slug;
        const img = $<HTMLImageElement>('img', tr)!; img.src = p.img; img.alt = p.name;
        $('.cell-user__meta .semibold', tr)!.textContent = p.name;
        $('.cell-user__meta .xs', tr)!.textContent = p.meta;
        $('[data-act="remove"]', tr)!.setAttribute('aria-label', `Hapus ${p.name}`);
        $('[data-session-products]')!.append(tr);
        flash(tr);
      });
      if (picked.size) toast({ title: `${picked.size} produk ditambahkan`, tone: 'light' });
    } }],
  });
}

/** Ringkasan di samping formulir ikut berubah saat isian diganti. */
function updateSummary() {
  const form = $('[data-session-form]');
  if (!form) return;
  const value = (name: string) => $<HTMLInputElement>(`[name="${name}"]`, form)!.value;
  const set = (key: string, text: string) => { const el = $(`[data-sum="${key}"]`); if (el) el.textContent = text; };
  const [from, to] = [new Date(value('opens_at')), new Date(value('closes_at'))];
  const date = (d: Date) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  if (+from && +to && to > from) set('period', `${date(from)} – ${date(to)} (${Math.round((new Date(to).setHours(0, 0, 0, 0) - new Date(from).setHours(0, 0, 0, 0)) / 864e5) + 1} hari)`);
  const prices = new Map(options().map((p) => [p.slug, p.price]));
  const rows = $$<HTMLElement>('[data-session-products] tr').map((tr) => ({ slug: tr.dataset.slug!, quota: parseInt($<HTMLInputElement>('input', tr)!.value, 10) || 0 }));
  set('products', `${rows.length} produk · ${rows.reduce((sum, r) => sum + r.quota, 0).toLocaleString('id-ID')} pcs`);
  const estimate = rows.reduce((sum, r) => sum + r.quota * (prices.get(r.slug) ?? 0), 0);
  const short = (n: number) => `Rp ${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`;
  set('revenue', `${short(estimate * 0.8)} – ${short(estimate)}`);
  set('code', value('code') || 'kode-link');
}
document.addEventListener('input', (e) => { if ((e.target as Element).closest('[data-session-form]')) updateSummary(); });
document.addEventListener('change', (e) => {
  const scheme = e.target as HTMLInputElement;
  if (scheme.name !== 'skema') return;
  $<HTMLInputElement>('[name="deposit_percent"]')!.value = scheme.value;
});
const watchProducts = () => { const table = $('[data-session-products]'); if (table) new MutationObserver(updateSummary).observe(table, { childList: true }); };
watchProducts();
document.addEventListener('prapesan:swap', (e) => { if ((e as CustomEvent<HTMLElement>).detail.dataset.part === 'main') watchProducts(); });

function saveSession(el: HTMLElement) {
  if (el.classList.contains('is-loading')) return;
  const form = $('[data-session-form]')!;
  const value = (name: string) => $<HTMLInputElement>(`[name="${name}"]`, form)!.value.trim();
  el.classList.add('is-loading');
  send(form.dataset.method as 'POST' | 'PUT', form.dataset.url!, {
    name: value('name'), code: value('code'), opens_at: value('opens_at'), closes_at: value('closes_at'), ready_at: value('ready_at'),
    deposit_percent: +value('deposit_percent'), deposit_hours: +value('deposit_hours'), settlement_days: +value('settlement_days'), status: el.dataset.status,
    products: $$<HTMLElement>('[data-session-products] tr').map((tr) => ({ slug: tr.dataset.slug, quota: parseInt($<HTMLInputElement>('input', tr)!.value, 10) || 0 })),
  }).then((reply) => { toast(reply); setTimeout(() => location.assign(reply.redirect!), 900); })
    .catch((error) => { fail(error); el.classList.remove('is-loading'); });
}

register({
  'session-add-product': (el) => formDialog({
    title: 'Tambah produk ke sesi', desc: 'Mitra langsung bisa memesan produk ini dari link PO.', submit: 'Tambah ke sesi',
    fields: [
      { name: 'name', label: 'Produk', required: true, placeholder: 'Ketik nama produk', suggestions: options().map((p) => p.name) },
      { name: 'quota', label: 'Kuota', type: 'number', value: 200, required: true, suffix: 'pcs' },
    ],
    onSubmit: async (v) => { toast(await send('POST', el.dataset.url!, v)); await refresh(); },
  }),
  'session-close': (el) => { send('POST', el.dataset.url!).then(async (reply) => { toast(reply); await refresh(); }).catch(fail); },
  'session-pick': pickProducts,
  'session-save': saveSession,
});
