// Tagihan (catat bayar) dan mitra (setujui/tolak pendaftar, ubah level).
import { $, $$, flash, toast } from '@/lib/ui';
import { register, removeWithUndo } from './actions';
import { levels, setBadge } from './data';
import { formDialog } from './modal';
import { get, update, set } from './store';

/* ---------- Tagihan ---------- */
let payRow: HTMLTableRowElement | null = null;

function markPaid(tr: HTMLTableRowElement, method = '') {
  setBadge($('.badge', tr), 'Lunas');
  const due = tr.cells[4];
  if (due) { due.className = 'small muted'; due.textContent = method ? `Dibayar · ${method}` : 'Dibayar 8 Mar'; }
  const btn = $('button', tr);
  if (btn) btn.replaceWith(Object.assign(document.createElement('span'), { className: 'xs subtle', textContent: 'Tercatat' }));
}

function payConfirm() {
  const d = document.getElementById('m-bayar');
  if (!payRow || !d) return;
  const inv = $('.semibold', payRow)!.textContent!.trim();
  const mitra = payRow.cells[1].textContent!.trim();
  const method = ($<HTMLSelectElement>('select', d)?.value || '').split(' ')[0];
  markPaid(payRow, method);
  flash(payRow);
  update<string[]>('paid', [], (l) => [...new Set([...l, inv])]);
  toast({ title: 'Pembayaran dicatat', desc: `${inv} · ${mitra} · lunas` });
}

/* ---------- Mitra ---------- */
function approve(el: HTMLElement) {
  const tr = el.closest('tr')!;
  const name = $('.cell-user__meta .semibold', tr)?.textContent?.trim() || 'Mitra';
  setBadge($$('.badge', tr).at(-1)!, 'Aktif');
  el.closest('td')!.replaceChildren(Object.assign(document.createElement('span'), { className: 'xs subtle', textContent: 'Disetujui' }));
  flash(tr);
  update<string[]>('mitra:approved', [], (l) => [...l, name]);
  toast({ title: `${name} disetujui`, desc: 'Link katalog & harga Reseller dikirim lewat WhatsApp' });
}

function reject(el: HTMLElement) {
  const tr = el.closest<HTMLElement>('tr')!;
  const name = $('.cell-user__meta .semibold', tr)?.textContent?.trim() || 'Mitra';
  removeWithUndo(tr, `Pendaftaran ${name} ditolak`,
    () => update<string[]>('mitra:rejected', [], (l) => [...l, name]),
    () => update<string[]>('mitra:rejected', [], (l) => l.filter((x) => x !== name)));
}

function changeLevel() {
  const badge = $('.page-head .badge');
  formDialog({
    title: 'Ubah level mitra', desc: 'Harga baru berlaku untuk pesanan berikutnya.', submit: 'Simpan level',
    fields: [
      { name: 'level', label: 'Level', type: 'select', options: levels().map((l) => l.name), value: badge?.textContent?.trim() },
      { name: 'alasan', label: 'Catatan', type: 'textarea', placeholder: 'Contoh: rata-rata 40 pcs per PO, naik ke Agen' },
    ],
    onSubmit: (v) => {
      if (badge) { badge.textContent = v.level; flash(badge); }
      set('mitra-detail:level', v.level);
      toast({ title: `Level diubah ke ${v.level}`, desc: 'Mitra mendapat notifikasi WhatsApp' });
    },
  });
}

register({ 'pay-confirm': payConfirm, 'mitra-approve': approve, 'mitra-reject': reject, 'mitra-level': changeLevel });

export function bindPartners(path: string, signal: AbortSignal) {
  if (path === '/app/tagihan') {
    const paid = get<string[]>('paid', []);
    $$<HTMLTableRowElement>('main tbody tr').forEach((tr) => { if (paid.includes($('.semibold', tr)?.textContent?.trim() || '')) markPaid(tr); });
    // isi dialog sesuai baris yang diklik
    document.addEventListener('click', (e) => {
      const b = (e.target as Element).closest('[data-open="m-bayar"]');
      if (!b) return;
      payRow = b.closest('tr');
      const d = document.getElementById('m-bayar');
      if (!payRow || !d) return;
      const inv = $('.semibold', payRow)!.textContent!.trim(), mitra = payRow.cells[1].textContent!.trim(), jenis = payRow.cells[2].textContent!.trim();
      const amount = payRow.cells[3].textContent!.trim();
      $('.modal__head p', d)!.textContent = `${inv} · ${mitra} · ${jenis}`;
      $('.modal__body .h4', d)!.textContent = amount;
      const input = $<HTMLInputElement>('.modal__body input[type=text]', d);
      if (input) input.value = amount.replace('Rp ', '');
    }, { capture: true, signal });
  }
  if (path === '/app/mitra') {
    const ok = get<string[]>('mitra:approved', []), no = get<string[]>('mitra:rejected', []);
    $$<HTMLTableRowElement>('main tbody tr').forEach((tr) => {
      const name = $('.cell-user__meta .semibold', tr)?.textContent?.trim() || '';
      if (no.includes(name)) tr.remove();
      else if (ok.includes(name)) { const b = $('[data-act="mitra-approve"]', tr); if (b) { setBadge($$('.badge', tr).at(-1)!, 'Aktif'); b.closest('td')!.textContent = 'Disetujui'; } }
    });
  }
  if (path === '/app/mitra-detail') {
    const lv = get('mitra-detail:level', '');
    const badge = $('.page-head .badge');
    if (lv && badge) badge.textContent = lv;
  }
}
