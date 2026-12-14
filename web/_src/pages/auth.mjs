import { ic, btn, img, field, check, doc, logo, iconBox, badge, chips } from '../lib.mjs';
const r = '';

const aside = (quote, who, slug) => `<aside class="auth__aside card--dark" aria-hidden="true">${img(r, slug, '', '')}<blockquote class="h3" style="max-width:440px;color:#fff">“${quote}”</blockquote><span class="small" style="color:#B8BFCC">${who}</span><div class="row gap-8 mt-4">${[['15 mnt', 'setup awal'], ['0', 'spreadsheet'], ['14 hari', 'uji coba gratis']].map(([a, b]) => `<div><div class="h3" style="color:var(--accent)">${a}</div><div class="xs" style="color:#B8BFCC">${b}</div></div>`).join('')}</div></aside>`;
const split = (title, form, a) => doc({ title, r, body: `<main class="auth"><div class="auth__form">${logo(r)}<div class="auth__inner">${form}</div><p class="xs subtle">© 2027 Prapesan · Dibangun oleh selesaiin.web.id</p></div>${a}</main>` });
const center = (title, inner) => doc({ title, r, body: `<main class="auth-center">${logo(r)}<div class="card card--raised auth-card stack gap-5">${inner}</div><a class="small muted row gap-2" href="masuk.html">${ic('chevL', 'sm')}Kembali ke halaman masuk</a></main>` });

const daftar = split('Daftar', `<div class="stack gap-2"><h1 class="h1">Daftarkan usahamu</h1><p class="muted">Gratis 14 hari, tanpa kartu kredit. Cocok untuk semua jenis UMKM.</p></div>
<form class="stack gap-4" data-demo="verifikasi.html" novalidate>
  <div class="grid grid-2" style="gap:16px">${field('Nama lengkap', { ph: 'Rina Aulia', required: 1, attrs: 'autocomplete="name"' })}${field('No. WhatsApp', { pre: '+62', ph: '812 3456 7890', type: 'tel', required: 1, attrs: 'autocomplete="tel-national"' })}</div>
  ${field('Email', { type: 'email', ph: 'nama@usaha.id', required: 1, attrs: 'autocomplete="email"' })}
  ${field('Nama usaha', { ph: 'Nurra Label', required: 1 })}
  ${field('Alamat toko', { suf: '.prapesan.id', value: 'nurralabel', state: 'valid', hint: '✓ Tersedia. Link ini dibagikan ke reseller.' })}
  ${field('Kata sandi', { password: 1, type: 'password', ph: 'Minimal 8 karakter', required: 1, attrs: 'minlength="8" autocomplete="new-password"', hint: 'Minimal 8 karakter, campur huruf dan angka.' })}
  ${check('Saya setuju dengan <a href="#" class="semibold" style="text-decoration:underline">Syarat Layanan</a> dan <a href="#" class="semibold" style="text-decoration:underline">Kebijakan Privasi</a>', true)}
  ${btn('Buat akun & mulai uji coba', 'primary', { block: 1, size: 'lg', type: 'submit' })}
</form><p class="small muted t-center">Sudah punya akun? <a class="semibold" style="color:var(--text)" href="masuk.html">Masuk</a></p>`,
  aside('Rekap PO Lebaran yang dulu tiga hari, sekarang selesai saat PO tutup.', 'Rina A. · Owner Nurra Label (ilustrasi)', 'gamis-alesha'));

const masuk = split('Masuk', `<div class="stack gap-2"><h1 class="h1">Selamat datang kembali</h1><p class="muted">Masuk ke dashboard usahamu.</p></div>
<form class="stack gap-4" data-demo="app/index.html" novalidate>
  ${field('Email', { type: 'email', ph: 'nama@usaha.id', required: 1, attrs: 'autocomplete="email"' })}
  ${field('Kata sandi', { password: 1, type: 'password', ph: '••••••••', required: 1, attrs: 'autocomplete="current-password"' })}
  <div class="row between">${check('Ingat saya 7 hari', true)}<a class="small semibold" href="lupa-sandi.html">Lupa sandi?</a></div>
  ${btn('Masuk', 'primary', { block: 1, size: 'lg', type: 'submit' })}
  <div class="row gap-3 xs subtle"><hr class="divider grow">atau<hr class="divider grow"></div>
  ${btn('Masuk dengan kode WhatsApp', 'secondary', { block: 1, size: 'lg', icon: 'chat', href: 'verifikasi.html' })}
</form>
<div class="alert">${ic('info', 'sm')}<span>Reseller masuk lewat link toko usaha, misalnya <b>nurralabel.prapesan.id</b>, bukan di halaman ini.</span></div>
<p class="small muted t-center">Belum punya akun? <a class="semibold" style="color:var(--text)" href="daftar.html">Coba gratis 14 hari</a></p>`,
  aside('Order hampers dari 40 reseller sekarang masuk satu tempat, DP-nya langsung tercatat.', 'Bu Ratna · Dapur Bu Ratna (ilustrasi)', 'hampers-nastar'));

const lupa = center('Lupa kata sandi', `${iconBox('lock', 'accent', { size: 'lg' })}<div class="stack gap-2"><h1 class="h2">Lupa kata sandi?</h1><p class="small muted">Masukkan email atau nomor WhatsApp yang terdaftar. Kami kirim link untuk membuat sandi baru.</p></div>
<form class="stack gap-4" novalidate onsubmit="event.preventDefault();this.nextElementSibling.hidden=false">${field('Email atau No. WhatsApp', { ph: 'nama@usaha.id', required: 1 })}${btn('Kirim link reset', 'primary', { block: 1, type: 'submit' })}</form>
<div class="alert alert--success" hidden role="status">${ic('check', 'sm')}<span>Link reset terkirim ke WhatsApp 0812 •••• 7890. Berlaku 30 menit.</span></div>`);

const verif = center('Verifikasi WhatsApp', `${iconBox('chat', 'accent', { size: 'lg' })}<div class="stack gap-2"><h1 class="h2">Masukkan kode dari WhatsApp</h1><p class="small muted">Kode 6 digit dikirim ke <b>+62 812 •••• 7890</b></p></div>
<form class="stack gap-4" data-demo="onboarding-profil.html"><div class="otp" data-otp>${[1, 2, 3, 4, 5, 6].map((n) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${n}" ${n === 1 ? 'autofocus' : ''} required>`).join('')}</div>
<p class="small muted">Belum menerima? <button type="button" class="semibold" style="color:var(--text)" data-toast='{"title":"Kode dikirim ulang","tone":"light"}'>Kirim ulang</button></p>${btn('Verifikasi', 'primary', { block: 1, type: 'submit' })}</form>
<div class="alert">${ic('shield', 'sm')}<span>Jangan bagikan kode ini ke siapa pun, termasuk yang mengaku tim Prapesan.</span></div>`);

const STEPS = [['Profil usaha', 'Nama, jenis usaha, kontak', 'onboarding-profil.html'], ['Level harga', 'Agen, reseller, member', 'onboarding-harga.html'], ['Produk pertama', 'Import Excel atau manual', 'onboarding-produk.html'], ['Undang mitra', 'Bagikan link toko', 'onboarding-mitra.html']];
const ob = (cur, title, inner) => doc({ title: 'Onboarding · ' + title, r, body: `<div class="onboard"><header class="onboard__top">${logo(r)}<div class="row gap-3 hide-mobile"><span class="small muted">Langkah ${cur + 1} dari 4</span><div style="width:160px">${`<div class="progress" role="progressbar" aria-valuenow="${(cur + 1) * 25}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres setup"><div class="progress__bar" style="width:${(cur + 1) * 25}%"></div></div>`}</div></div><a class="small semibold" href="app/index.html">Lewati dulu</a></header>
<main class="onboard__body"><nav class="steps" aria-label="Langkah setup">${STEPS.map(([t, d, h], i) => `<a href="${h}" class="step ${i < cur ? 'is-done' : i === cur ? 'is-current' : ''}" ${i === cur ? 'aria-current="step"' : ''}><span class="step__num">${i < cur ? ic('check', 'sm') : i + 1}</span><span class="step__label stack" style="line-height:1.3"><span class="small semibold">${t}</span><span class="xs subtle">${d}</span></span></a>`).join('')}</nav>
<section class="card card--pad stack gap-6" style="padding:32px">${inner}</section></main></div>` });
const nav = (prev, next, label = 'Simpan & lanjut') => `<div class="row between">${prev ? btn('Kembali', 'secondary', { icon: 'chevL', href: prev }) : btn('Nanti saja', 'ghost', { href: 'app/index.html' })}${btn(label, 'primary', { iconR: 'arrowR', href: next })}</div>`;

const ob1 = ob(0, 'Profil usaha', `<div class="stack gap-2"><h1 class="h1">Ceritakan usahamu</h1><p class="muted">Kami siapkan template katalog dan varian sesuai jenis usahamu.</p></div>
<fieldset class="field" style="border:0"><legend class="label" style="margin-bottom:8px">Jenis usaha</legend><div class="grid grid-4 keep-2" style="gap:12px">${[['Fashion & hijab', 'gamis-alesha'], ['Kuliner & hampers', 'hampers-nastar'], ['Skincare & kosmetik', 'serum-glow'], ['Kerajinan & lainnya', 'tas-anyaman']].map(([t, s], i) => `<label class="option-card" style="padding:0;overflow:hidden;gap:0;position:relative"><input type="radio" name="jenis" ${i === 0 ? 'checked' : ''}>${img(r, s, '', '')}<span class="small semibold" style="padding:10px 12px">${t}</span></label>`).join('')}</div><span class="hint">Varian otomatis: ukuran & warna. Bisa diubah kapan saja.</span></fieldset>
<div class="grid grid-2" style="gap:16px">${field('Nama usaha', { value: 'Nurra Label' })}${field('Kota', { select: ['Pekanbaru, Riau', 'Bandung, Jawa Barat', 'Medan, Sumatera Utara'] })}${field('WhatsApp usaha', { pre: '+62', value: '812 3456 7890', type: 'tel' })}${field('Instagram', { pre: '@', value: 'nurralabel', opt: 1 })}</div>
<label class="dropzone" style="cursor:pointer">${ic('upload', 'lg')}<span class="small semibold" style="color:var(--text)">Unggah logo usaha</span><span class="xs">PNG atau JPG, maks. 2 MB</span><input type="file" accept="image/*" class="sr-only"></label>
${nav('', 'onboarding-harga.html')}`);

const ob2 = ob(1, 'Level harga', `<div class="stack gap-2"><h1 class="h1">Atur level harga</h1><p class="muted">Level menentukan harga yang dilihat setiap mitra. Urutan dari harga termurah.</p></div>
<div class="card card--flat"><div class="table-wrap"><table class="table"><thead><tr><th>#</th><th>Nama level</th><th>Potongan dari eceran</th><th>Syarat</th><th></th></tr></thead><tbody>
${[['Distributor', '50.000', 'min. 100 pcs'], ['Agen', '40.000', 'min. 30 pcs'], ['Reseller', '24.000', 'min. 6 pcs'], ['Member', '0', 'tanpa minimal']].map(([n, p, s], i) => `<tr><td class="subtle">${i + 1}</td><td><input class="input" style="height:38px;width:150px" value="${n}" aria-label="Nama level ${i + 1}"></td><td><div class="input-group" style="width:170px"><span class="input-group__addon">− Rp</span><input class="input" style="height:36px" value="${p}" aria-label="Potongan ${n}"></div></td><td><span class="small muted">${s}</span></td><td><button class="icon-btn" aria-label="Hapus level ${n}" style="width:34px;height:34px">${ic('trash', 'sm')}</button></td></tr>`).join('')}</tbody></table></div><div style="padding:12px 16px">${btn('Tambah level', 'ghost', { size: 'sm', icon: 'plus' })}</div></div>
<div class="alert alert--note">${ic('info', 'sm')}<span>Contoh: harga eceran Rp 239.000 → Reseller Rp 215.000, Agen Rp 199.000, Distributor Rp 189.000.</span></div>
${nav('onboarding-profil.html', 'onboarding-produk.html')}`);

const ob3 = ob(2, 'Produk pertama', `<div class="stack gap-2"><h1 class="h1">Tambahkan produk pertama</h1><p class="muted">Pilih cara paling cepat. Semua bisa diubah nanti.</p></div>
<div class="grid grid-2" style="gap:12px">${[['sheet', 'Import dari Excel', 'Paling cepat untuk banyak produk. Unduh template, isi, unggah.', 1], ['edit', 'Isi manual', 'Cocok kalau produk masih sedikit.', 0]].map(([i, t, d, on]) => `<label class="option-card" style="position:relative"><input type="radio" name="cara" ${on ? 'checked' : ''}>${iconBox(i, on ? 'dark' : 'accent')}<span class="semibold mt-2">${t}</span><span class="small muted">${d}</span></label>`).join('')}</div>
<label class="dropzone" style="cursor:pointer">${ic('upload', 'lg')}<span class="semibold" style="color:var(--text)">Tarik file Excel ke sini</span><span class="small">atau klik untuk memilih · .xlsx / .csv</span><input type="file" accept=".xlsx,.csv" class="sr-only"></label>
<div class="row between wrap gap-3 card card--flat" style="padding:12px 16px">${iconBox('sheet', 'success', { size: 'sm' })}<div class="grow"><div class="small semibold">produk-koleksi-lebaran.xlsx</div><div class="xs subtle">24 produk · 186 varian terbaca</div></div>${badge('Siap diimpor', 'success')}</div>
<a class="small semibold row gap-2" href="#">${ic('download', 'sm')}Unduh template Excel</a>
${nav('onboarding-harga.html', 'onboarding-mitra.html', 'Import 24 produk')}`);

const ob4 = ob(3, 'Undang mitra', `<div class="stack gap-2"><h1 class="h1">Undang agen & reseller</h1><p class="muted">Bagikan link toko. Reseller yang daftar otomatis masuk level Reseller; agen menunggu persetujuanmu.</p></div>
<div class="row start wrap gap-6"><div class="stack gap-4 grow" style="min-width:260px">
  <div class="field"><span class="label">Link toko</span><div class="row gap-2"><div class="input row grow" style="background:var(--surface-2)">nurralabel.prapesan.id/gabung</div>${btn('Salin', 'secondary', { icon: 'copy', attrs: 'data-copy="https://nurralabel.prapesan.id/gabung"' })}</div></div>
  ${field('Pesan undangan', { textarea: 1, value: 'Assalamualaikum kak, Nurra Label sekarang pakai sistem PO baru. Daftar jadi reseller di link ini ya, harga & stok langsung kelihatan: nurralabel.prapesan.id/gabung' })}
  <div class="row wrap gap-3">${btn('Kirim ke WhatsApp', 'primary', { icon: 'chat' })}${btn('Import kontak Excel', 'secondary', { icon: 'sheet' })}</div></div>
  <div class="card card--flat stack gap-3" style="padding:20px;align-items:center;width:220px"><svg class="qr" viewBox="0 0 29 29" role="img" aria-label="Kode QR link gabung">${qr()}</svg><span class="small semibold">Scan untuk gabung</span>${btn('Unduh poster QR', 'secondary', { size: 'sm', icon: 'download' })}</div></div>
${nav('onboarding-produk.html', 'onboarding-selesai.html', 'Selesai')}`);

const selesai = doc({ title: 'Toko siap', r, body: `<main class="auth-center" data-confetti><div class="success-burst"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></div>
<h1 class="display t-center" style="max-width:760px">Tokomu siap terima pesanan!</h1><p class="lead t-center" style="max-width:560px">24 produk dan 4 level harga sudah tersimpan. Langkah berikutnya: buka sesi PO pertamamu.</p>
<div class="row wrap center gap-3">${[['package', '24 produk'], ['tag', '4 level harga'], ['users', '12 undangan terkirim']].map(([i, t]) => `<span class="pill">${ic(i, 'sm')}${t}</span>`).join('')}</div>
<div class="row wrap center gap-3">${btn('Buka sesi PO pertama', 'primary', { size: 'lg', iconR: 'arrowR', href: 'app/sesi-po-baru.html' })}${btn('Ke dashboard', 'secondary', { size: 'lg', href: 'app/index.html' })}</div></main>` });

export function qr() {
  let o = '', seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const fin = (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20); if (!fin && rnd() > .52) o += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  const f = (x, y) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" fill="none" stroke="#14213D"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<g fill="#14213D">${o}${f(0, 0)}${f(22, 0)}${f(0, 22)}</g><rect x="12" y="12" width="5" height="5" rx="1" fill="#FDE68A" stroke="#14213D" stroke-width=".4"/>`;
}

export default [
  { path: 'daftar.html', html: daftar }, { path: 'masuk.html', html: masuk }, { path: 'lupa-sandi.html', html: lupa }, { path: 'verifikasi.html', html: verif },
  { path: 'onboarding-profil.html', html: ob1 }, { path: 'onboarding-harga.html', html: ob2 }, { path: 'onboarding-produk.html', html: ob3 }, { path: 'onboarding-mitra.html', html: ob4 }, { path: 'onboarding-selesai.html', html: selesai },
];
