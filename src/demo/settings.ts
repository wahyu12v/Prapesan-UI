// Langganan, pengaturan usaha (logo, reset demo), tim, laporan per periode, dan langkah onboarding.
import { $, $$, confetti, flash, num, toast } from '@/lib/ui';
import { register, removeWithUndo, wa } from './actions';
import { initials, setBadge } from './data';
import { download, downloadCsv, qrSvg } from './files';
import { confirmDialog, formDialog } from './modal';
import { get, resetDemo, set, update } from './store';

/* ---------- Langganan ---------- */
type Plan = { method: string; period: string };
function applyPlan(p: Plan) {
  const hero = $('main .card--dark');
  if (hero) {
    setBadge($('.badge', hero), 'Aktif'); $('.badge', hero)!.className = 'badge badge--gold';
    $('.badge', hero)!.textContent = p.period === 'Tahunan' ? 'Aktif · tahunan' : 'Aktif · bulanan';
    const btn = $$('button', hero).find((b) => /Aktifkan/.test(b.textContent || ''));
    if (btn) { btn.replaceWith(Object.assign(document.createElement('span'), { className: 'badge badge--success', textContent: `Dibayar via ${p.method}` })); }
  }
  const hist = $$('main section.card').find((s) => /Riwayat tagihan/.test(s.textContent || ''));
  const tr = hist && $<HTMLTableRowElement>('tbody tr', hist);
  if (tr) { tr.cells[1].textContent = p.period === 'Tahunan' ? 'Rp 2.490.000' : 'Rp 249.000'; setBadge($('.badge', tr), 'Lunas'); }
  const sub = $('.sidebar__store .xs'); if (sub) sub.textContent = 'Paket Usaha · aktif';
}

function activate() {
  formDialog({
    title: 'Aktifkan paket Usaha', desc: 'Rp 249.000/bulan + 0,3% omzet, maksimal Rp 749.000. Bisa berhenti kapan saja.', submit: 'Bayar & aktifkan',
    fields: [
      { name: 'period', label: 'Periode', type: 'select', options: ['Bulanan', 'Tahunan'], hint: 'Tahunan: bayar 10 bulan, pakai 12 bulan' },
      { name: 'method', label: 'Metode bayar', type: 'select', options: ['QRIS', 'VA BCA', 'VA Mandiri', 'Kartu kredit'] },
    ],
    onSubmit: (v) => {
      const p = { method: v.method, period: v.period };
      set('plan', p); applyPlan(p); confetti();
      toast({ title: 'Paket Usaha aktif', desc: `Pembayaran ${v.period.toLowerCase()} via ${v.method} berhasil` });
    },
  });
}

function addMethod(apply?: { type: string; no: string }) {
  const render = (m: { type: string; no: string }) => {
    const box = $$('main section.card').find((s) => /Metode bayar langganan/.test(s.textContent || ''));
    const body = box && $('.card__body', box);
    if (!body) return;
    body.replaceChildren(Object.assign(document.createElement('div'), { className: 'row between card card--flat', style: 'padding:12px 14px', innerHTML: `<span class="stack"><span class="semibold small"></span><span class="xs subtle">Otomatis ditagih setiap tanggal 1</span></span><span class="badge badge--success">Utama</span>` }));
    $('.semibold', body)!.textContent = `${m.type} •••• ${m.no}`;
    flash(body);
  };
  if (apply) { render(apply); return; }
  formDialog({
    title: 'Tambah metode bayar', size: 'sm', submit: 'Simpan metode',
    fields: [
      { name: 'type', label: 'Jenis', type: 'select', options: ['Kartu Visa', 'Kartu Mastercard', 'GoPay', 'OVO'] },
      { name: 'no', label: '4 digit terakhir / nomor HP', required: true, placeholder: '4521' },
    ],
    onSubmit: (v) => { const m = { type: v.type, no: v.no.replace(/\D/g, '').slice(-4) || v.no }; set('pay-method', m); render(m); toast({ title: 'Metode bayar tersimpan', tone: 'light' }); },
  });
}

/* ---------- Tim ---------- */
type Member = { name: string; contact: string; role: string };
function addMemberRow(m: Member) {
  const tbody = $('main tbody');
  const tpl = tbody?.lastElementChild as HTMLTableRowElement | null;
  if (!tpl) return;
  const tr = tpl.cloneNode(true) as HTMLTableRowElement;
  $('.avatar', tr)!.textContent = initials(m.name);
  $('.cell-user__meta .semibold', tr)!.textContent = m.name;
  $('.cell-user__meta .xs', tr)!.textContent = `Undangan terkirim · ${m.contact}`;
  const sel = $<HTMLSelectElement>('select', tr); if (sel) { sel.value = m.role; sel.id = sel.name = `role-${Date.now()}`; }
  tbody!.append(tr);
  return tr;
}

/* ---------- Laporan per periode ---------- */
const FACTOR: Record<string, number> = { '7 hari': 0.24, '30 hari': 1, '3 bulan': 2.7, 'tahun ini': 2.95 };

register({
  'plan-activate': activate,
  'pay-method': () => addMethod(),
  'team-invite': () => formDialog({
    title: 'Undang anggota tim', desc: 'Undangan dikirim lewat WhatsApp. Kursi tersisa: 2.', submit: 'Kirim undangan',
    fields: [
      { name: 'name', label: 'Nama', required: true, placeholder: 'Contoh: Sari Wulandari' },
      { name: 'contact', label: 'Nomor WhatsApp', type: 'tel', required: true, prefix: '+62', placeholder: '812 0000 0000' },
      { name: 'role', label: 'Peran', type: 'select', options: ['Admin', 'Gudang'], hint: 'Gudang hanya melihat rekap & pengiriman' },
    ],
    onSubmit: (v) => {
      if (get<Member[]>('team', []).length >= 2) return 'Kursi paket Usaha sudah penuh (5 dari 5).';
      const m = { name: v.name, contact: `+62 ${v.contact}`, role: v.role };
      update<Member[]>('team', [], (l) => [...l, m]);
      flash(addMemberRow(m) || null);
      toast({ title: `Undangan terkirim ke ${v.name}`, desc: 'Lewat WhatsApp · berlaku 7 hari' });
    },
  }),
  'reset-demo': async () => {
    if (!(await confirmDialog({ title: 'Reset data demo?', desc: 'Pesanan, level, keranjang, dan perubahan lain kembali ke data contoh awal.', confirm: 'Reset', danger: true }))) return;
    resetDemo(); location.reload();
  },
  'level-row-add': (el) => {
    const tbody = el.closest('.card, section')?.querySelector('tbody');
    const tpl = tbody?.lastElementChild as HTMLTableRowElement | null;
    if (!tbody || !tpl) return;
    const tr = tpl.cloneNode(true) as HTMLTableRowElement;
    $$<HTMLInputElement>('input', tr).forEach((i) => { i.value = ''; });
    const minCell = tr.cells[3]; if (minCell) minCell.innerHTML = '<span class="small muted">diatur nanti</span>';
    tbody.append(tr);
    renumber(tbody);
    $<HTMLInputElement>('input', tr)?.focus();
    flash(tr);
  },
  'level-row-remove': (el) => {
    const tr = el.closest('tr')!; const tbody = tr.parentElement!;
    if (tbody.children.length <= 1) { toast({ title: 'Minimal satu level harga', tone: 'light' }); return; }
    removeWithUndo(tr, 'Level dihapus', () => renumber(tbody), () => renumber(tbody));
  },
  'invite-wa': () => wa('Assalamualaikum Kak, Nurra Label sekarang pakai sistem PO. Daftar jadi mitra di sini ya: https://nurralabel.prapesan.id/gabung'),
  'poster-qr': () => download('poster-gabung-nurra-label.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840"><rect width="600" height="840" fill="#F7F3EA"/><rect x="40" y="40" width="520" height="760" rx="32" fill="#14213D"/><text x="300" y="140" fill="#FDE68A" font-family="Outfit,sans-serif" font-size="44" font-weight="700" text-anchor="middle">Nurra Label</text><text x="300" y="190" fill="#fff" font-family="sans-serif" font-size="22" text-anchor="middle">Gabung jadi mitra PO</text><g transform="translate(150 240)">${qrSvg('https://nurralabel.prapesan.id/gabung', 300)}</g><text x="300" y="610" fill="#fff" font-family="sans-serif" font-size="20" text-anchor="middle">Scan untuk lihat harga mitra</text><text x="300" y="650" fill="#F2B705" font-family="monospace" font-size="18" text-anchor="middle">nurralabel.prapesan.id/gabung</text></svg>`, 'image/svg+xml'),
  'template-excel': () => downloadCsv('template-import-produk-prapesan', [
    ['Nama produk', 'Kategori', 'Harga eceran', 'Warna (pisah koma)', 'Ukuran (pisah koma)', 'Kuota', 'Deskripsi'],
    ['Gamis Alesha', 'Gamis', '239000', 'Dusty Rose, Sage, Navy', 'S, M, L, XL', '600', 'Gamis ceruty babydoll'],
    ["Khimar Syar'i Nadia", 'Khimar', '129000', 'Hitam, Navy, Mocca', 'All size', '300', 'Khimar 2 layer'],
  ]),
});

function renumber(tbody: Element) { $$('tr', tbody).forEach((tr, i) => { const c = (tr as HTMLTableRowElement).cells[0]; if (c && /^\d+$/.test(c.textContent!.trim())) c.textContent = String(i + 1); }); }

export function bindSettings(path: string, signal: AbortSignal) {
  // logo usaha tampil di sidebar semua halaman dashboard
  const logo = get<string>('logo', '');
  if (logo) $$('.sidebar__store .avatar, main .avatar--lg').forEach((a) => { a.textContent = ''; a.style.background = `center/cover url(${logo})`; });
  if (get('plan', null)) { const s = $('.sidebar__store .xs'); if (s) s.textContent = 'Paket Usaha · aktif'; }

  if (path === '/app/langganan') {
    const p = get<Plan | null>('plan', null); if (p) applyPlan(p);
    const m = get<{ type: string; no: string } | null>('pay-method', null); if (m) addMethod(m);
  }
  if (path === '/app/pengaturan-tim') get<Member[]>('team', []).forEach(addMemberRow);
  if (path === '/app/pengaturan') {
    $$('main [data-act="choose-file"]').forEach((b) => b.addEventListener('prapesan:file', (e) => {
      const f = (e as CustomEvent<File>).detail;
      if (!f.type.startsWith('image/')) { toast({ title: 'Pilih file gambar (JPG/PNG)', tone: 'danger' }); return; }
      const r = new FileReader();
      r.onload = () => {
        const url = String(r.result);
        $$('.sidebar__store .avatar, main .avatar--lg').forEach((a) => { a.textContent = ''; a.style.background = `center/cover url(${url})`; flash(a); });
        if (url.length < 400_000) set('logo', url);
      };
      r.readAsDataURL(f);
    }, { signal }));
  }
  if (path === '/app/laporan') {
    const vals = $$('main .stat__value').map((v) => v.textContent || '');
    document.addEventListener('prapesan:segment', (e) => {
      const f = FACTOR[(e as CustomEvent<string>).detail] ?? 1;
      $$('main .stat__value').forEach((v, i) => {
        const t = vals[i];
        if (/jt/.test(t)) v.textContent = `Rp ${(parseFloat(t.replace(/[^\d,]/g, '').replace(',', '.')) * f).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`;
        else if (/rb/.test(t)) v.textContent = t;
        else if (/^\d+$/.test(t.trim())) v.textContent = String(Math.max(1, Math.round(num(t) * (i === 3 ? Math.min(1, 0.6 + f / 4) : f))));
        flash(v);
      });
      $$<HTMLElement>('main .chart__bar').forEach((b, i) => { b.style.transform = `scaleY(${Math.min(1, 0.35 + ((i * 37 + f * 50) % 65) / 100)})`; b.style.transformOrigin = 'bottom'; b.style.transition = 'transform .5s var(--ease-out)'; });
    }, { signal });
  }
}
