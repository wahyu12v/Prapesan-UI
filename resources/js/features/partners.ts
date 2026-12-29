// Tagihan (catat bayar) dan mitra (setujui/tolak pendaftar, ubah level).
import { $, toast } from '../lib/ui';
import { formDialog } from '../lib/dialog';
import { send } from '../lib/http';
import { refresh } from '../lib/live';
import { fail, register, wa } from './actions';

let payUrl = '';

register({
  'pay-confirm': (el) => {
    const method = $<HTMLSelectElement>('select', el.closest('dialog')!)!.value;
    send('POST', payUrl, { method }).then(async (reply) => { toast(reply); await refresh(); }).catch(fail);
  },
  'partner-status': (el) => {
    const { url, status, previous } = el.dataset as Record<string, string>;
    send('PATCH', url, { status }).then(async (reply) => {
      const undo = previous && (() => send('PATCH', url, { status: previous }).then(refresh).catch(fail));
      toast({ ...reply, ...(undo ? { tone: 'light', action: 'Urungkan', duration: 6000, onAction: undo } : {}) });
      await refresh();
    }).catch(fail);
  },
  'mitra-level': (el) => formDialog({
    title: 'Ubah level mitra', desc: 'Harga baru berlaku untuk pesanan berikutnya.', submit: 'Simpan level',
    fields: [
      { name: 'level', label: 'Level', type: 'select', options: JSON.parse(el.dataset.options!), value: el.dataset.value },
      { name: 'alasan', label: 'Catatan', type: 'textarea', placeholder: 'Contoh: rata-rata 40 pcs per PO, naik ke Agen' },
    ],
    onSubmit: async (v) => { toast(await send('PATCH', el.dataset.url!, v)); await refresh(); },
  }),
  'partner-invite': (el) => {
    const dialog = el.closest('dialog')!;
    const phone = $<HTMLInputElement>('input', dialog)!.value.split(',')[0].replace(/\D/g, '').replace(/^(62|0)/, '');
    if (!phone) { toast({ title: 'Isi nomor WhatsApp dulu', tone: 'light' }); return; }
    wa(`Assalamualaikum Kak, ${el.dataset.store} sekarang pakai sistem PO. Daftar jadi mitra di sini ya: ${el.dataset.link}`, `62${phone}`);
  },
});

// Dialog "Catat pembayaran" diisi dari baris yang diklik
document.addEventListener('click', (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-open="m-bayar"]');
  const dialog = document.getElementById('m-bayar');
  if (!button || !dialog) return;
  payUrl = button.dataset.url!;
  $('.modal__head p', dialog)!.textContent = button.dataset.label!;
  $('.modal__body .h4', dialog)!.textContent = button.dataset.amount!;
  $<HTMLInputElement>('.modal__body input[type=text]', dialog)!.value = button.dataset.amount!.replace('Rp ', '');
}, true);
