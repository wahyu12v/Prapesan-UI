// Dialog dinamis memakai komponen .modal yang sudah ada: info, konfirmasi, dan form tambah/ubah data.
import { closeDialog, openDialog } from './ui';

type Attrs = Record<string, string | number | boolean | undefined | null>;
/** Pembuat elemen kecil. Teks selalu lewat textContent (aman dari input pengguna). */
export function h(tag: string, attrs: Attrs = {}, ...kids: (Node | string | null | undefined | false)[]) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k === 'text') el.textContent = String(v);
    else if (k === 'html') el.innerHTML = String(v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids) if (c) el.append(c);
  return el;
}

const X = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
let seq = 0;

export type Action = { label: string; kind?: 'primary' | 'secondary' | 'danger'; submit?: boolean; onClick?: () => void | boolean };
export type DialogOpt = { title: string; desc?: string; body?: Node | string; actions?: Action[]; size?: 'sm' | 'lg'; form?: boolean; onClose?: () => void };

/** Buka dialog baru; dihapus dari DOM setelah ditutup. */
export function showDialog({ title, desc, body, actions = [{ label: 'Tutup', kind: 'secondary' }], size, form, onClose }: DialogOpt) {
  const id = `dd-${++seq}`;
  const d = h('dialog', { class: `modal ${size ? 'modal--' + size : ''}`, 'aria-labelledby': `${id}-t` }) as HTMLDialogElement;
  const close = () => closeDialog(d);
  const head = h('div', { class: 'modal__head' },
    h('div', { class: 'stack gap-1 grow' }, h('h2', { class: 'modal__title', id: `${id}-t`, text: title }), desc ? h('p', { class: 'small muted', text: desc }) : null),
    h('button', { class: 'modal__close', type: 'button', 'aria-label': 'Tutup', html: X }));
  const inner = h(form ? 'form' : 'div', { class: 'modal__body', novalidate: form ? true : undefined });
  if (typeof body === 'string') inner.innerHTML = body; else if (body) inner.append(body);
  const foot = h('div', { class: 'modal__foot' });
  actions.forEach((a) => {
    const b = h('button', { class: `btn btn--${a.kind || 'primary'}`, type: a.submit ? 'submit' : 'button' }, h('span', { text: a.label }));
    if (a.submit && form) b.setAttribute('form', `${id}-f`);
    if (!a.submit) b.addEventListener('click', () => { if (a.onClick?.() !== false) close(); });
    foot.append(b);
  });
  if (form) inner.id = `${id}-f`;
  d.append(head, inner, foot);
  head.querySelector('.modal__close')!.addEventListener('click', close);
  d.addEventListener('click', (e) => { if (e.target === d) close(); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  d.addEventListener('close', () => { onClose?.(); d.remove(); });
  document.body.append(d);
  openDialog(d);
  return { dialog: d, body: inner, close };
}

export function confirmDialog(o: { title: string; desc?: string; confirm?: string; danger?: boolean }) {
  return new Promise<boolean>((res) => {
    let ok = false;
    showDialog({
      title: o.title, desc: o.desc, size: 'sm', onClose: () => res(ok),
      actions: [{ label: 'Batal', kind: 'secondary' }, { label: o.confirm || 'Ya, lanjutkan', kind: o.danger ? 'danger' : 'primary', onClick: () => { ok = true; } }],
    });
  });
}

export type Field = {
  name: string; label: string; type?: 'text' | 'number' | 'tel' | 'email' | 'date' | 'select' | 'textarea' | 'rp';
  options?: string[]; value?: string | number; required?: boolean; hint?: string; placeholder?: string; prefix?: string; suffix?: string; half?: boolean; min?: number; suggestions?: string[];
};
export type Values = Record<string, string>;

function control(f: Field, id: string) {
  const common = { id, name: f.name, required: f.required, placeholder: f.placeholder, 'aria-describedby': f.hint ? `${id}-h` : undefined };
  if (f.type === 'select') {
    const s = h('select', { class: 'select', ...common }) as HTMLSelectElement;
    (f.options || []).forEach((o) => s.append(h('option', { text: o })));
    if (f.value !== undefined) s.value = String(f.value);
    return s;
  }
  if (f.type === 'textarea') return h('textarea', { class: 'textarea', ...common, text: f.value ?? '' });
  const input = h('input', { class: 'input', ...common, type: f.type === 'rp' ? 'text' : f.type || 'text', inputmode: f.type === 'rp' || f.type === 'number' ? 'numeric' : undefined, min: f.type === 'number' ? f.min ?? 1 : undefined, list: f.suggestions ? `${id}-l` : undefined, autocomplete: f.suggestions ? 'off' : undefined }) as HTMLInputElement;
  if (f.value !== undefined) input.value = f.type === 'rp' ? Number(f.value).toLocaleString('id-ID') : String(f.value);
  if (f.type === 'rp') input.addEventListener('input', () => { const n = parseInt(input.value.replace(/\D/g, ''), 10); input.value = n ? n.toLocaleString('id-ID') : ''; });
  const pre = f.prefix || (f.type === 'rp' ? 'Rp' : '');
  if (!pre && !f.suffix) return input;
  return h('div', { class: 'input-group' }, pre ? h('span', { class: 'input-group__addon', text: pre }) : null, input, f.suffix ? h('span', { class: 'input-group__addon', text: f.suffix }) : null);
}

/** Form dalam dialog. onSubmit boleh mengembalikan pesan galat (string) untuk membatalkan. */
export function formDialog(o: { title: string; desc?: string; fields: Field[]; submit?: string; danger?: boolean; size?: 'sm' | 'lg'; onSubmit: (v: Values) => void | string | Promise<void | string> }) {
  const grid = h('div', { class: 'demo-form' });
  o.fields.forEach((f, i) => {
    const id = `ff-${seq + 1}-${i}`;
    grid.append(h('div', { class: `field ${f.half ? 'field--half' : ''}` },
      h('label', { class: 'label', for: id, text: f.label }, !f.required && f.type !== 'select' ? h('span', { class: 'opt', text: ' (opsional)' }) : null),
      control(f, id),
      f.suggestions ? h('datalist', { id: `${id}-l` }, ...f.suggestions.map((s) => h('option', { value: s }))) : null,
      f.hint ? h('span', { class: 'hint', id: `${id}-h`, text: f.hint }) : null));
  });
  const err = h('div', { class: 'alert alert--danger', role: 'alert', hidden: true });
  const { dialog, body, close } = showDialog({
    title: o.title, desc: o.desc, size: o.size, form: true, body: h('div', { class: 'stack gap-4' }, grid, err),
    actions: [{ label: 'Batal', kind: 'secondary' }, { label: o.submit || 'Simpan', kind: o.danger ? 'danger' : 'primary', submit: true }],
  });
  const form = body as HTMLFormElement;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const v: Values = {};
    new FormData(form).forEach((val, k) => { v[k] = String(val).trim(); });
    const btn = dialog.querySelector<HTMLButtonElement>('button[type=submit]')!;
    btn.classList.add('is-loading'); btn.disabled = true;
    err.hidden = true;
    // Galat dari server (mis. validasi 422) ditampilkan di dalam dialog, isian tidak hilang
    Promise.resolve().then(() => o.onSubmit(v)).catch((error: Error) => error.message).then((msg) => {
      btn.classList.remove('is-loading'); btn.disabled = false;
      if (typeof msg === 'string') { err.textContent = msg; err.hidden = false; return; }
      close();
    });
  });
  return { dialog, close };
}
