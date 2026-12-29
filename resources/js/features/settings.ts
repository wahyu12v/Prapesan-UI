// Langganan, pengaturan usaha, tim, dan langkah onboarding.
import { $, $$, confetti, flash, toast } from '../lib/ui';
import { confirmDialog, formDialog } from '../lib/dialog';
import { download, downloadCsv, qrSvg } from '../lib/files';
import { send } from '../lib/http';
import { refresh } from '../lib/live';
import { fail, register, removeWithUndo, wa } from './actions';

const JOIN = 'https://nurralabel.prapesan.id/gabung';
const renumber = (tbody: Element) => $$<HTMLTableRowElement>('tr', tbody).forEach((tr, i) => { const c = tr.cells[0]; if (/^\d+$/.test(c.textContent!.trim())) c.textContent = String(i + 1); });

function save(section: HTMLElement) {
  const channels: Record<string, boolean> = {};
  const data: Record<string, unknown> = {};
  $$<HTMLInputElement>('[name]', section).forEach((i) => {
    if (i.name.startsWith('channel_')) channels[i.name.slice(8)] = i.checked; else data[i.name] = i.value.trim();
  });
  if (Object.keys(channels).length) data.payment_channels = channels;
  return send('POST', section.dataset.url!, data);
}

register({
  'settings-save': (el) => {
    el.classList.add('is-loading');
    save(el.closest('[data-settings]')!).then(async (reply) => { toast(reply); await refresh(); }).catch(fail).finally(() => el.classList.remove('is-loading'));
  },
  'plan-activate': (el) => formDialog({
    title: 'Aktifkan paket Usaha', desc: 'Rp 249.000/bulan + 0,3% omzet, maksimal Rp 749.000. Bisa berhenti kapan saja.', submit: 'Bayar & aktifkan',
    fields: [
      { name: 'period', label: 'Periode', type: 'select', options: ['Bulanan', 'Tahunan'], hint: 'Tahunan: bayar 10 bulan, pakai 12 bulan' },
      { name: 'method', label: 'Metode bayar', type: 'select', options: ['QRIS', 'VA BCA', 'VA Mandiri', 'Kartu kredit'] },
    ],
    onSubmit: async (v) => { toast(await send('POST', el.dataset.url!, v)); confetti(); await refresh(); },
  }),
  'pay-method': (el) => formDialog({
    title: 'Tambah metode bayar', size: 'sm', submit: 'Simpan metode',
    fields: [
      { name: 'type', label: 'Jenis', type: 'select', options: ['Kartu Visa', 'Kartu Mastercard', 'GoPay', 'OVO'] },
      { name: 'last_four', label: '4 angka terakhir', required: true, placeholder: '4521', hint: 'Jangan isi nomor lengkap' },
    ],
    onSubmit: async (v) => { toast({ ...(await send('POST', el.dataset.url!, v)), tone: 'light' }); await refresh(); },
  }),
  'team-invite': (el) => formDialog({
    title: 'Undang anggota tim', desc: `Kursi tersisa: ${el.dataset.left}.`, submit: 'Kirim undangan',
    fields: [
      { name: 'name', label: 'Nama', required: true, placeholder: 'Contoh: Sari Wulandari' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'sari@usaha.id' },
      { name: 'role', label: 'Peran', type: 'select', options: ['Admin', 'Gudang'], hint: 'Gudang hanya melihat rekap & pengiriman' },
    ],
    onSubmit: async (v) => { toast(await send('POST', el.dataset.url!, v)); await refresh(); },
  }),
  'reset-demo': async (el) => {
    if (!(await confirmDialog({ title: 'Reset data demo?', desc: 'Semua pesanan, mitra, produk, dan perubahan lain kembali ke data contoh awal.', confirm: 'Reset', danger: true }))) return;
    toast({ title: 'Mengembalikan data…', desc: 'Butuh beberapa detik', tone: 'light', duration: 8000 });
    send('POST', el.dataset.url!).then(() => location.assign(el.dataset.next!)).catch(fail);
  },
  'level-row-add': (el) => {
    const tbody = el.closest('.card, section')!.querySelector('tbody')!;
    const tr = tbody.lastElementChild!.cloneNode(true) as HTMLTableRowElement;
    $$<HTMLInputElement>('input', tr).forEach((i) => { i.value = ''; });
    if (tr.cells[3]) tr.cells[3].innerHTML = '<span class="small muted">diatur nanti</span>';
    tbody.append(tr);
    renumber(tbody);
    $<HTMLInputElement>('input', tr)?.focus();
    flash(tr);
  },
  'level-row-remove': (el) => {
    const tr = el.closest('tr')!, tbody = tr.parentElement!;
    if (tbody.children.length <= 1) { toast({ title: 'Minimal satu level harga', tone: 'light' }); return; }
    removeWithUndo(tr, 'Level dihapus', () => renumber(tbody));
  },
  'invite-wa': () => wa(`Assalamualaikum Kak, Nurra Label sekarang pakai sistem PO. Daftar jadi mitra di sini ya: ${JOIN}`),
  'poster-qr': () => download('poster-gabung-nurra-label.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840"><rect width="600" height="840" fill="#F3F5F9"/><rect x="40" y="40" width="520" height="760" rx="32" fill="#1746B8"/><text x="300" y="140" fill="#CFE0FF" font-family="Geist,sans-serif" font-size="44" font-weight="700" text-anchor="middle">Nurra Label</text><text x="300" y="190" fill="#fff" font-family="sans-serif" font-size="22" text-anchor="middle">Gabung jadi mitra PO</text><g transform="translate(150 240)">${qrSvg(JOIN, 300)}</g><text x="300" y="610" fill="#fff" font-family="sans-serif" font-size="20" text-anchor="middle">Scan untuk lihat harga mitra</text><text x="300" y="650" fill="#CFE0FF" font-family="monospace" font-size="18" text-anchor="middle">nurralabel.prapesan.id/gabung</text></svg>`, 'image/svg+xml'),
  'template-excel': () => downloadCsv('template-import-produk-prapesan', [
    ['Nama produk', 'Kategori', 'Harga eceran', 'Warna (pisah koma)', 'Ukuran (pisah koma)', 'Kuota', 'Deskripsi'],
    ['Gamis Alesha', 'Gamis', '239000', 'Dusty Rose, Sage, Navy', 'S, M, L, XL', '600', 'Gamis ceruty babydoll'],
    ["Khimar Syar'i Nadia", 'Khimar', '129000', 'Hitam, Navy, Mocca', 'All size', '300', 'Khimar 2 layer'],
  ]),
});

// Bagian dengan data-autosave (saklar metode bayar, aturan DP) tersimpan begitu diubah
document.addEventListener('change', (e) => {
  const section = (e.target as Element).closest<HTMLElement>('[data-autosave]');
  if (section) save(section).then((reply) => toast({ ...reply, tone: 'light', duration: 2500 })).catch((error) => { fail(error); refresh(); });
});

// Peran anggota tim tersimpan begitu dipilih
document.addEventListener('change', (e) => {
  const select = (e.target as Element).closest<HTMLSelectElement>('select[data-role-url]');
  if (select) send('PATCH', select.dataset.roleUrl!, { role: select.value }).then((reply) => toast({ ...reply, tone: 'light' })).catch((error) => { fail(error); refresh(); });
});

// Logo usaha diunggah begitu file dipilih
document.addEventListener('prapesan:file', (e) => {
  const button = e.target as HTMLElement;
  if (!button.dataset.upload) return;
  const data = new FormData();
  data.append('logo', (e as CustomEvent<File>).detail);
  send('POST', button.dataset.upload, data).then(async (reply) => { toast(reply); await refresh(); }).catch(fail);
});
