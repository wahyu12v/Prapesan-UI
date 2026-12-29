// Pesanan: buat pesanan manual, label kirim, pilih sesi, tolak bukti transfer, cetak invoice.
import { $, $$, toast } from '../lib/ui';
import { formDialog, h, showDialog } from '../lib/dialog';
import { barcodeSvg, brandHtml, printPreview } from '../lib/files';
import { send } from '../lib/http';
import { refresh, setParams } from '../lib/live';
import { register } from './actions';

const text = (el: Element | null | undefined) => el?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
/** Teks dari data dipakai di dokumen cetak (HTML), jadi harus di-escape. */
export const esc = (s: string) => h('i', { text: s }).innerHTML;

register({
  'order-new': (el) => formDialog({
    title: 'Pesanan manual', desc: 'Untuk pesanan yang masuk lewat chat. Tagihan DP dibuat otomatis.', submit: 'Buat pesanan',
    fields: [
      { name: 'mitra', label: 'Mitra', required: true, placeholder: 'Ketik nama mitra', suggestions: JSON.parse($('#data-mitra')!.textContent!) },
      { name: 'produk', label: 'Produk', required: true, placeholder: 'Ketik nama produk', suggestions: JSON.parse($('#data-produk')!.textContent!) },
      { name: 'qty', label: 'Jumlah', type: 'number', value: 12, required: true, suffix: 'pcs', half: true },
      { name: 'status', label: 'Status pembayaran', type: 'select', options: ['Menunggu DP', 'DP lunas', 'Lunas'], half: true },
      { name: 'catatan', label: 'Catatan', type: 'textarea', placeholder: 'Contoh: warna Sage semua, kirim JNE' },
    ],
    onSubmit: async (v) => { toast(await send('POST', el.dataset.url!, v)); await refresh(); },
  }),
  'print-labels': () => {
    const rows = $$<HTMLTableRowElement>('main tbody tr').filter((tr) => $<HTMLInputElement>('input[type=checkbox]', tr)?.checked);
    if (!rows.length) { toast({ title: 'Pilih pesanan dulu', desc: 'Centang pesanan yang ingin dicetak labelnya.', tone: 'light' }); return; }
    const labels = rows.map((tr) => {
      const no = text($('a', tr));
      return `<div class="label"><div class="row">${brandHtml()}<b>${esc(no)}</b></div><p class="muted" style="margin:10px 0 2px">Kepada</p><h3>${esc(text($('.cell-user__meta .semibold', tr)))}</h3><p class="muted" style="margin:0">${esc(tr.dataset.address!)}</p><p class="muted" style="margin:0 0 8px">${esc(tr.dataset.phone!)} · ${esc(text(tr.cells[3]))} pcs · ${esc(tr.dataset.courier!)}</p>${barcodeSvg(no)}<p style="margin:4px 0 0;font:600 11px monospace;letter-spacing:.2em">${esc(no.replace(/-/g, ''))}</p><p class="muted" style="margin:8px 0 0;font-size:11px">Pengirim: Nurra Label · 0812 3456 7890 · Pekanbaru</p></div>`;
    });
    printPreview(`Label kirim (${rows.length})`, `<div class="labels">${labels.join('')}</div>`);
  },
  'session-menu': (btn) => {
    const options: Record<string, string> = JSON.parse(btn.dataset.options!);
    const current = new URL(location.href).searchParams.get('sesi') ?? '';
    const list = h('div', { class: 'stack gap-2' });
    Object.entries({ '': 'Semua sesi', ...options }).forEach(([code, name]) => list.append(h('label', { class: 'option-card row gap-3', style: 'flex-direction:row;align-items:center' }, h('input', { type: 'radio', name: 'sesi', value: code, checked: code === current }), h('span', { class: 'semibold', text: name }))));
    showDialog({
      title: 'Pilih sesi PO', size: 'sm', body: list,
      actions: [{ label: 'Batal', kind: 'secondary' }, { label: 'Tampilkan', onClick: () => {
        const code = $<HTMLInputElement>('input:checked', list)?.value ?? '';
        $('span', btn)!.textContent = `Sesi: ${options[code] ?? 'Semua'}`;
        setParams({ sesi: code });
      } }],
    });
  },
  'order-reject': (el) => formDialog({
    title: 'Tolak bukti transfer', desc: 'Pesanan kembali menunggu DP sampai mitra mengirim bukti baru.', danger: true, submit: 'Tolak bukti',
    fields: [
      { name: 'alasan', label: 'Alasan', type: 'select', options: ['Nominal tidak sesuai', 'Bukti tidak terbaca', 'Rekening tujuan salah', 'Transfer belum masuk'] },
      { name: 'pesan', label: 'Pesan untuk mitra', type: 'textarea', value: 'Mohon unggah ulang bukti transfer DP ya, Kak. Terima kasih.' },
    ],
    onSubmit: async (v) => { toast({ ...(await send('POST', el.dataset.url!, v)), tone: 'light' }); await refresh(); },
  }),
  'print-invoice': (el) => {
    const { invoice, date, name, address } = el.dataset as Record<string, string>;
    const no = text($('main h1'));
    const items = $$<HTMLTableRowElement>('main table tbody tr').map((tr) => `<tr><td>${esc(text($('.semibold', tr)))}</td><td class="muted">${esc(text(tr.cells[1]))}</td>${[2, 3, 4].map((i) => `<td class="r">${esc(text(tr.cells[i]))}</td>`).join('')}</tr>`).join('');
    const sums = $$('main .card__foot .kv').map((k) => `<div class="row" style="padding:4px 0"><span class="muted">${esc(text(k.children[0]))}</span><b>${esc(text(k.children[1]))}</b></div>`).join('');
    printPreview(`Invoice ${esc(no)}`, `<div class="row" style="align-items:flex-start">${brandHtml()}<div style="text-align:right"><h2>INVOICE</h2><div class="muted">${esc(invoice)} · ${esc(no)}</div><div class="muted">Tanggal ${esc(date)}</div></div></div>
      <div class="row" style="margin:24px 0"><div><div class="muted">Ditagihkan ke</div><b>${esc(name)}</b><div class="muted">${esc(address)}</div></div><div style="text-align:right"><div class="muted">Pembayaran</div><b>BCA 123-456-7890</b><div class="muted">a.n. Nurra Label</div></div></div>
      <table><thead><tr><th>Produk</th><th>Varian</th><th class="r">Qty</th><th class="r">Harga</th><th class="r">Subtotal</th></tr></thead><tbody>${items}</tbody></table>
      <div style="margin:16px 0 0 auto;max-width:320px">${sums}</div><p class="muted" style="margin-top:32px">DP dibayar sebelum produksi, pelunasan sebelum barang ready. Terima kasih sudah order di Nurra Label.</p>`);
  },
});
