// ===== AUTH & ONBOARDING
const authPanel = (kind, tone, quote, who) => `<div class="col between" style="width:600px;flex:none;background:var(--primary);color:#fff;padding:48px;position:relative;overflow:hidden">
<i style="position:absolute;right:-120px;bottom:-120px;width:360px;height:360px;border-radius:50%;background:rgba(255,255,255,.06)"></i>
${photo(kind, tone, 400, 24)}
<div class="col g12"><p class="h2">“${quote}”</p><span class="bs" style="color:var(--primary-soft)">${who}</span></div>
<div class="row g32">${[['15 mnt', 'Setup awal'], ['0', 'Spreadsheet'], ['14 hari', 'Uji coba gratis']].map(([v, l]) => `<div class="col"><span class="h3">${v}</span><span class="cap" style="color:var(--primary-soft)">${l}</span></div>`).join('')}</div></div>`;

S['B01-daftar-desktop'] = { w: 1440, h: 960, html: () => `<div class="row stretch" style="width:1440px;height:960px">
<div class="col grow center" style="padding:40px 96px;gap:28px">${logo()}<div class="col g16" style="width:480px">
<div class="col g6"><h1 class="h1">Daftarkan usahamu</h1><p class="bm muted">Gratis 14 hari, tanpa kartu kredit. Cocok untuk semua jenis UMKM.</p></div>
<div class="row g16">${field('Nama lengkap', 'Rina Aulia', { style: 'flex:1' })}${field('No. WhatsApp', '0812 3456 7890', { style: 'flex:1', pre: '+62' })}</div>
${field('Email kerja', 'rina@nurralabel.id')}${field('Nama usaha', 'Nurra Label')}
${field('Alamat toko Anda', 'nurralabel', { suf: '.prapesan.id', focus: 1, hint: `<span class="row g6 ok">${ic('check', 14)}nurralabel.prapesan.id tersedia</span>` })}
${field('Kata sandi', '••••••••••', { sufIc: 'eye', hint: 'Minimal 8 karakter, campuran huruf dan angka.' })}
<div class="row g10">${chk()}<span class="bs muted">Saya setuju dengan <b class="pri">Syarat Layanan</b> dan <b class="pri">Kebijakan Privasi</b></span></div>
${btn('Buat akun & mulai uji coba', 'primary', { block: 1 })}
<span class="bs muted">Sudah punya akun? <b class="pri">Masuk</b></span></div></div>
${authPanel('khimar', 'navy', 'Rekap PO Lebaran yang dulu tiga hari, sekarang selesai saat PO tutup.', 'Rina A. · Owner Nurra Label (ilustrasi)')}</div>` };

S['B02-masuk-desktop'] = { w: 1440, h: 960, html: () => `<div class="row stretch" style="width:1440px;height:960px">
<div class="col grow center" style="padding:40px 96px;gap:28px">${logo()}<div class="col g16" style="width:420px">
<div class="col g6"><h1 class="h1">Selamat datang kembali</h1><p class="bm muted">Masuk ke dashboard usahamu.</p></div>
${field('Email', 'rina@nurralabel.id', { icon: 'user' })}${field('Kata sandi', '••••••••••', { icon: 'lock', sufIc: 'eye' })}
<div class="row between"><span class="row g8">${chk()}<span class="bs muted">Ingat saya 7 hari</span></span><b class="lm pri">Lupa kata sandi?</b></div>
${btn('Masuk', 'primary', { block: 1 })}
<div class="row g12"><span class="divider grow"></span><span class="cap subtle">atau</span><span class="divider grow"></span></div>
${btn('Masuk dengan kode WhatsApp', 'secondary', { block: 1, icon: 'chat' })}
<div class="row g10 start" style="padding:14px;border-radius:12px;background:var(--info-soft);color:var(--info)">${ic('info', 18)}<span class="bs">Mitra (agen/reseller) masuk lewat link toko usaha, misalnya <b>nurralabel.prapesan.id</b>, bukan di halaman ini.</span></div>
<span class="bs muted">Belum punya akun? <b class="pri">Coba gratis 14 hari</b></span></div></div>
${authPanel('box', 'cookie', 'Order hampers dari 40 reseller sekarang masuk satu tempat, DP-nya langsung kecatat.', 'Bu Ratna · Dapur Bu Ratna (ilustrasi)')}</div>` };

const stepper = (cur, steps) => `<div class="col g8" style="width:260px;flex:none">${steps.map(([t, d], i) => { const st = i < cur ? 'done' : i === cur ? 'on' : 'todo'; return `<div class="row g12 start" style="padding:12px;border-radius:12px;${st === 'on' ? 'background:#fff;border:1px solid var(--border);box-shadow:var(--sh-sm)' : ''}"><span class="av" style="width:28px;height:28px;font-size:12px;background:var(--${st === 'done' ? 'success' : st === 'on' ? 'primary' : 'muted'});color:${st === 'todo' ? 'var(--text-muted)' : '#fff'}">${st === 'done' ? ic('check', 16) : i + 1}</span><div class="col"><span class="lm ${st === 'todo' ? 'muted' : ''}">${t}</span><span class="cap subtle">${d}</span></div></div>`; }).join('')}</div>`;
const OB_STEPS = [['Profil brand', 'Nama, logo, kontak'], ['Level harga', 'Distributor sampai member'], ['Produk pertama', 'Atau import dari Excel'], ['Undang mitra', 'Bagikan link toko']];
const obShell = (cur, body) => `<div class="col" style="width:1440px;min-height:960px"><div class="row between" style="height:72px;padding:0 40px;background:#fff;border-bottom:1px solid var(--border)">${logo()}<div class="row g12"><span class="lm muted">Langkah ${cur + 1} dari 4</span><div style="width:160px">${prog((cur + 1) / 4)}</div></div>${btn('Lewati dulu', 'ghost', { sm: 1 })}</div>
<div class="row g48 start" style="padding:48px 160px">${stepper(cur, OB_STEPS)}<div class="card col g24 grow" style="padding:40px;box-shadow:var(--sh-sm)">${body}</div></div></div>`;

S['B05-onboarding-level-harga'] = { w: 1440, html: () => obShell(1, `<div class="col g8"><h1 class="h1">Atur level harga</h1><p class="bm muted">Level menentukan harga yang dilihat setiap mitra. Urutkan dari harga termurah (pembelian terbanyak) ke termahal.</p></div>
<table class="t"><thead><tr><th style="width:70px">Urutan</th><th>Nama level</th><th>Minimal order</th><th>Syarat bergabung</th><th style="width:40px"></th></tr></thead><tbody>
${[['Distributor', '100 pcs / PO', 'Disetujui owner'], ['Agen', '30 pcs / PO', 'Disetujui owner'], ['Reseller', '6 pcs / PO', 'Otomatis'], ['Member', '1 pcs', 'Otomatis']].map(([n, m, s], i) => `<tr><td><span class="row g8 subtle">${ic('menu', 16)}<b class="muted">${i + 1}</b></span></td><td><div class="inp" style="height:38px">${n}</div></td><td><div class="inp" style="height:38px"><span class="grow">${m.split(' ')[0]}</span><span class="affix">${m.split(' ').slice(1).join(' ')}</span></div></td><td><span class="row g8 bs">${s}${ic('chevD', 16)}</span></td><td class="subtle">${ic('trash', 18)}</td></tr>`).join('')}</tbody></table>
<div class="row g8 center lm pri" style="height:48px;border-radius:12px;border:1.5px dashed var(--border)">${ic('plus', 18)}Tambah level</div>
<div class="row g12" style="padding:16px;border-radius:12px;background:var(--accent-soft);color:var(--accent)">${ic('sparkle', 20)}<span class="bs">Tips: harga per level diisi di langkah berikutnya, langsung di tabel produk. Level bisa diubah kapan saja.</span></div>
<div class="row between">${btn('Kembali', 'secondary', { icon: 'chevL' })}${btn('Simpan & lanjut', 'primary', { iconR: 'arrowR' })}</div>`) };

S['B06-onboarding-produk-pertama'] = { w: 1440, html: () => obShell(2, `<div class="col g8"><h1 class="h1">Tambahkan produk pertama</h1><p class="bm muted">Pilih cara yang paling cepat untuk Anda. Semua bisa diubah nanti.</p></div>
<div class="row g16 stretch">${[['sheet', 'Import dari Excel', 'Unduh template, isi produk, variasi, dan harga per level. Cocok untuk 10+ produk.', 1], ['edit', 'Isi manual', 'Tambah satu per satu dengan form. Cocok untuk koleksi kecil.', 0]].map(([i, t, d, on]) => `<div class="col g12 p24 grow" style="border-radius:16px;border:${on ? '2px solid var(--primary);background:var(--bg)' : '1px solid var(--border)'}"><div class="row between">${icb(i, on ? 'primary' : 'primary-soft', on ? 'on-primary' : 'primary', 44, 22, 12)}<span class="radio ${on ? 'on' : ''}"></span></div><span class="h4">${t}</span><span class="bs muted">${d}</span></div>`).join('')}</div>
<div class="col g16 center" style="align-items:center;padding:36px;border-radius:16px;border:1.5px dashed var(--primary);background:var(--primary-soft)">${icb('upload', 'surface', 'primary', 56, 26, 16)}<div class="col g4" style="align-items:center"><span class="h4">Tarik file Excel ke sini</span><span class="bs muted">atau <b class="pri">pilih file</b> · .xlsx maks. 5 MB</span></div>${btn('Unduh template Excel', 'secondary', { sm: 1, icon: 'download' })}</div>
<div class="row g12 p16" style="border-radius:12px;border:1px solid var(--border)">${icb('sheet', 'success-soft', 'success', 40, 20)}<div class="col grow"><span class="lm">produk-koleksi-lebaran.xlsx</span><span class="cap subtle">24 produk · 186 variasi · 4 level harga terdeteksi</span></div>${badge('Siap diimpor', 'success')}</div>
<div class="row between">${btn('Kembali', 'secondary', { icon: 'chevL' })}${btn('Import 24 produk', 'primary', { iconR: 'arrowR' })}</div>`) };

S['B09-daftar-mobile'] = { w: 390, h: 844, dsf: 2, html: () => phone(`<div class="col" style="padding:12px 20px 24px;gap:14px">${logo(false, .85)}<div class="col g4"><h1 class="h2">Daftarkan usahamu</h1><p class="bs muted">Uji coba gratis 14 hari. Tanpa kartu kredit.</p></div>
${field('Nama lengkap', 'Rina Aulia')}${field('No. WhatsApp', '0812 3456 7890', { pre: '+62' })}${field('Nama usaha', 'Nurra Label')}
${field('Alamat toko Anda', 'nurralabel', { suf: '.prapesan.id', focus: 1, hint: `<span class="row g6 ok">${ic('check', 14)}Tersedia</span>` })}
${field('Kata sandi', '••••••••••', { sufIc: 'eye' })}
<div class="row g10">${chk()}<span class="cap muted">Saya setuju dengan Syarat Layanan &amp; Kebijakan Privasi</span></div>
${btn('Buat akun & mulai uji coba', 'primary', { block: 1 })}<span class="bs muted tc">Sudah punya akun? <b class="pri">Masuk</b></span></div>`) };

S['B10-masuk-mobile'] = { w: 390, h: 844, dsf: 2, html: () => `<div class="phone"><div class="sbar" style="color:#fff;background:var(--primary)"><span>09.41</span><span class="row g6"><span style="font-size:12px">5G</span>${ic('chart', 14)}</span></div>
<div class="col g16" style="padding:20px 20px 36px;background:var(--primary);color:#fff;position:relative;overflow:hidden"><i style="position:absolute;right:-60px;top:-40px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.07)"></i>${logo(true, .85)}<h1 class="h2">Selamat datang kembali</h1><p class="bs" style="color:var(--primary-soft)">Masuk ke dashboard usahamu.</p></div>
<div class="col g16" style="padding:28px 20px">${field('Email', 'rina@nurralabel.id', { icon: 'user' })}${field('Kata sandi', '••••••••••', { icon: 'lock', sufIc: 'eye' })}
<div class="row between"><span class="row g8">${chk()}<span class="bs muted">Ingat saya 7 hari</span></span><b class="lm pri">Lupa sandi?</b></div>
${btn('Masuk', 'primary', { block: 1 })}${btn('Masuk dengan kode WhatsApp', 'secondary', { block: 1, icon: 'chat' })}
<div class="row g10 start" style="padding:14px;border-radius:12px;background:var(--info-soft);color:var(--info)">${ic('info', 18)}<span class="bs">Reseller masuk lewat link toko usaha, bukan di halaman ini.</span></div></div></div>` };
