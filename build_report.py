"""Build report/report.html (A4 landscape) + report/img/*.jpg from png/. Then: node pdf.mjs"""
import os, glob, html
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
PNG, OUT = os.path.join(ROOT, 'png'), os.path.join(ROOT, 'report')
IMG = os.path.join(OUT, 'img'); os.makedirs(IMG, exist_ok=True)

CAP = {
 'A01': ('Beranda website (desktop)', 'Halaman utama untuk menarik UMKM: hero dengan janji utama, contoh jenis usaha, perbandingan sebelum/sesudah, 4 langkah cara kerja, fitur per peran, rekap produksi, harga, testimoni, FAQ, dan CTA konsultasi WhatsApp.'),
 'A02': ('Halaman Fitur', 'Sembilan fitur inti dalam grid, lalu pendalaman harga per level dan tagihan otomatis dengan contoh produk kuliner (hampers).'),
 'A03': ('Halaman Harga', 'Tiga paket dengan batas atas biaya, kalkulator omzet, tabel perbandingan fitur, add-on, dan FAQ soal tagihan.'),
 'A04': ('Jadwalkan demo', 'Form singkat untuk UMKM yang ingin melihat demo 30 menit, termasuk pilihan jenis usaha dan slot jadwal.'),
 'A05': ('Halaman 404', 'Pesan error yang tetap ramah dan sesuai konteks PO, dengan jalan kembali yang jelas.'),
 'A06': ('Beranda website (mobile)', 'Versi HP dari beranda: konten dipadatkan, CTA penuh lebar, kartu ringkas.'),
 'A07': ('Menu mobile terbuka', 'Navigasi layar penuh dengan CTA dan ajakan konsultasi WhatsApp.'),
 'A08': ('Harga (mobile)', 'Kartu paket bertumpuk dan kalkulator estimasi biaya.'),
 'B01': ('Daftar akun (desktop)', 'Pendaftaran pemilik usaha: nama, WhatsApp, email, alamat toko, dan kata sandi. Panel kanan berisi testimoni.'),
 'B02': ('Masuk (desktop)', 'Login owner/tim dengan opsi kode WhatsApp. Reseller diarahkan ke link toko masing-masing.'),
 'B03': ('Lupa kata sandi', 'Reset sandi lewat email atau WhatsApp, dengan status sukses di tempat.'),
 'B04': ('Onboarding 1: profil usaha', 'Pilih jenis usaha agar template varian otomatis menyesuaikan (ukuran/warna, rasa/isi, dsb.).'),
 'B05': ('Onboarding 2: level harga', 'Atur level mitra (Distributor, Agen, Reseller, Member) dan aturan potongannya.'),
 'B06': ('Onboarding 3: produk pertama', 'Import Excel atau isi manual. Disertai template unduhan.'),
 'B07': ('Onboarding 4: undang mitra', 'Link gabung, pesan WhatsApp siap kirim, dan poster QR.'),
 'B08': ('Onboarding selesai', 'Momen sukses dengan ringkasan setup dan CTA buka sesi PO pertama.'),
 'B09': ('Daftar (mobile)', 'Pendaftaran dari HP dengan validasi alamat toko langsung.'),
 'B10': ('Masuk (mobile)', 'Login ringkas dengan opsi kode WhatsApp.'),
 'B11': ('Verifikasi OTP WhatsApp', 'Enam kotak kode, hitung mundur kirim ulang, dan peringatan keamanan.'),
 'C01': ('Dashboard: beranda', 'Ringkasan omzet, DP masuk, tagihan jatuh tempo, mitra aktif, grafik mingguan, PO berjalan, pesanan terbaru, dan daftar tindakan.'),
 'C02': ('Sesi PO', 'Daftar sesi PO dengan status, progres kuota, dan omzet per sesi.'),
 'C03': ('Detail sesi PO', 'Kuota per produk, skema bayar, link PO, dan aksi tutup PO.'),
 'C04': ('Buat sesi PO', 'Form tiga bagian: info & jadwal, produk & kuota, skema pembayaran, dengan ringkasan di samping.'),
 'C05': ('Produk', 'Katalog produk dengan varian, harga, stok kuota, dan status.'),
 'C06': ('Produk: kondisi kosong', 'Empty state untuk UMKM baru, dengan dua jalan cepat: tambah manual atau import Excel.'),
 'C07': ('Form produk', 'Varian, foto, dan matriks harga per level untuk setiap ukuran.'),
 'C08': ('Level harga', 'Aturan potongan per level, syarat minimal order, dan pratinjau harga.'),
 'C09': ('Mitra', 'Daftar agen/reseller dengan level, total belanja, dan status persetujuan.'),
 'C10': ('Detail mitra', 'Statistik belanja, riwayat pesanan, kontak, harga khusus, dan catatan internal.'),
 'C11': ('Pesanan', 'Tabel pesanan dengan filter status pembayaran dan aksi massal.'),
 'C12': ('Detail pesanan', 'Item, rincian biaya, linimasa status, dan pembayaran.'),
 'C13': ('Tagihan', 'Semua invoice DP/pelunasan dengan status jatuh tempo dan pengingat.'),
 'C14': ('Rekap produksi', 'Matriks varian per produk dari pesanan sah, siap ekspor ke vendor.'),
 'C15': ('Laporan', 'Omzet per periode, produk terlaris, dan mitra teratas.'),
 'C16': ('Pengaturan: pembayaran', 'Metode VA/QRIS, rekening pencairan, dan aturan DP default.'),
 'C17': ('Pengaturan: tim & akses', 'Anggota tim, peran, dan matriks hak akses.'),
 'C18': ('Langganan', 'Paket aktif, pemakaian bulan ini, dan riwayat tagihan Prapesan.'),
 'C19': ('Panel notifikasi', 'Dropdown notifikasi dengan filter dan penanda belum dibaca.'),
 'D01': ('Modal: tutup PO lebih awal', 'Konfirmasi dengan dampak yang dijelaskan sebelum aksi yang tidak bisa diulang.'),
 'D02': ('Modal: import Excel', 'Pratinjau hasil baca file dengan baris bermasalah ditandai dan alasan errornya.'),
 'D03': ('Modal: undang mitra', 'Undangan WhatsApp massal dan pilihan level awal.'),
 'D04': ('Modal: harga khusus mitra', 'Harga khusus per mitra di atas harga level, dengan masa berlaku.'),
 'D05': ('Dialog: hapus produk', 'Aksi destruktif: ketik HAPUS untuk konfirmasi, atau pilih arsipkan.'),
 'D06': ('Command palette (Ctrl+K)', 'Cari mitra, pesanan, dan aksi cepat dari keyboard.'),
 'D07': ('Modal: catat pembayaran manual', 'Untuk transfer di luar VA/QRIS, dengan unggah bukti.'),
 'D08': ('Modal: ekspor rekap', 'Pilih format dan isi file; tanpa harga agar aman dikirim ke vendor.'),
 'D09': ('Toast & status', 'Varian toast sukses, info, error, dan banner offline.'),
 'D10': ('State: memuat (skeleton)', 'Kerangka halaman saat data dimuat agar tata letak tidak melompat.'),
 'D11': ('State: error koneksi', 'Pesan error yang menenangkan, dengan tombol coba lagi dan bantuan.'),
 'E01': ('Owner mobile: beranda', 'Ringkasan omzet dan tindakan penting untuk owner yang memantau dari HP.'),
 'E02': ('Owner mobile: pesanan', 'Daftar pesanan dengan filter cepat dan status bayar.'),
 'E03': ('Owner mobile: periksa bukti transfer', 'Bottom sheet untuk mencocokkan nominal dan konfirmasi lunas.'),
 'E04': ('Owner mobile: menu lainnya', 'Akses cepat ke modul lain, pengaturan, dan bantuan.'),
 'E05': ('Owner mobile: buat sesi PO', 'Wizard 3 langkah; langkah 2 mengatur produk & kuota.'),
 'F01': ('Reseller: gabung', 'Halaman daftar mitra dari link toko UMKM, dengan pilihan level.'),
 'F02': ('Reseller: katalog', 'Katalog dengan harga sesuai level, sisa kuota, dan hitung mundur PO.'),
 'F03': ('Reseller: detail produk', 'Pilih warna dan jumlah per ukuran, dengan harga level dan diskon jumlah.'),
 'F03b': ('Reseller: sheet pilih varian', 'Bottom sheet cepat dari katalog untuk produk sederhana.'),
 'F04': ('Reseller: keranjang', 'Ringkasan item, diskon jumlah otomatis, dan subtotal.'),
 'F05': ('Reseller: checkout', 'Alamat, kurir, dan skema DP 50% / pelunasan.'),
 'F06': ('Reseller: bayar via VA', 'Nomor VA dengan hitung mundur dan cara bayar.'),
 'F06b': ('Reseller: bayar via QRIS', 'Kode QR dengan nominal, masa berlaku, dan status menunggu.'),
 'F07': ('Reseller: pembayaran berhasil', 'Konfirmasi DP lunas, ringkasan, dan langkah berikutnya.'),
 'F08': ('Reseller: keranjang kosong', 'Empty state yang mengajak kembali ke katalog sebelum PO tutup.'),
 'F09': ('Reseller: pesanan saya', 'Status setiap pesanan dengan progres produksi.'),
 'F10': ('Reseller: tagihan', 'Tagihan belum dibayar dan riwayat pembayaran.'),
 'F11': ('Reseller: akun', 'Profil, progres naik level, dan kontak UMKM.'),
 'F12': ('Reseller: notifikasi', 'Pembayaran, jatuh tempo, PO baru, dan pengiriman.'),
 'G00': ('Prinsip gerak & token animasi', 'Empat token durasi, kurva easing, serta aturan lakukan/hindari untuk semua animasi.'),
 'G01': ('Tombol: tekan → memuat → berhasil', 'Umpan balik fisik, status proses anti-klik ganda, dan konfirmasi singkat.'),
 'G02': ('Modal: muncul & tutup', 'Scrim dan modal tumbuh dari tengah; tutup lebih cepat dari buka; fokus keyboard dijaga.'),
 'G03': ('Toast notifikasi', 'Masuk dari kanan, bar sisa waktu, berhenti saat disorot kursor, lalu keluar.'),
 'G04': ('Tambah ke keranjang', 'Thumbnail produk terbang ke ikon keranjang, badge memantul, snackbar muncul.'),
 'G05': ('Pembayaran berhasil', 'Lingkaran mengisi, centang digambar, konfeti, lalu teks nominal naik.'),
 'G06': ('Hitung mundur tutup PO', 'Digit bergeser vertikal; mode peringatan otomatis di bawah 1 jam.'),
 'G07': ('Skeleton ke konten', 'Kerangka berkilau menahan tata letak, konten masuk bertahap per baris.'),
 'G08': ('Transisi halaman mobile', 'Shared element dari kartu ke header detail, plus geser kembali dari tepi.'),
 'G09': ('Bottom sheet', 'Masuk dengan pantulan, titik snap, dan tutup dengan tarikan ke bawah.'),
 'G10': ('Tarik untuk segarkan + angka naik', 'Indikator mengikuti jarak tarik, lalu omzet dihitung naik ke nilai baru.'),
}
SECTIONS = [
 ('A', 'Website marketing', 'Halaman publik untuk menarik dan meyakinkan UMKM, desktop dan mobile.'),
 ('B', 'Autentikasi & onboarding', 'Daftar, masuk, pemulihan akun, dan 4 langkah setup sampai toko siap terima pesanan.'),
 ('C', 'Dashboard owner (desktop)', 'Ruang kerja utama owner dan tim admin untuk mengelola PO dari awal sampai rekap.'),
 ('D', 'Modal, dialog & state', 'Lapisan interaksi di atas dashboard: konfirmasi, form cepat, notifikasi, dan kondisi memuat/error.'),
 ('E', 'Aplikasi owner (mobile)', 'Versi HP untuk owner yang memantau dan mengambil keputusan cepat di luar kantor.'),
 ('F', 'Portal reseller (mobile)', 'Pengalaman agen dan reseller dari gabung, belanja, bayar, sampai melacak pesanan.'),
 ('G', 'Storyboard animasi & transisi', 'Gerak dan transisi dijabarkan frame demi frame lengkap dengan durasi, easing, dan linimasa properti.'),
]

def jpg(src, name, maxw=1440):
    im = Image.open(src).convert('RGB')
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    p = os.path.join(IMG, name); im.save(p, 'JPEG', quality=86, optimize=True); return 'img/' + name, im.size

pages, toc, pno = [], [], [0]
def page(body, cls='', sec=''):
    pno[0] += 1
    foot = '' if cls == 'cover' else f'<footer><span>Prapesan · Laporan Desain UI/UX</span><span>{html.escape(sec)}</span><span>Dibangun oleh <b>selesaiin.web.id</b> · {pno[0]}</span></footer>'
    pages.append(f'<section class="pg {cls}">{body}{foot}</section>')

files = sorted(glob.glob(os.path.join(PNG, '*.png')))
key = lambda f: os.path.basename(f).split('-')[0]
groups = {s[0]: [f for f in files if key(f).startswith(s[0])] for s in SECTIONS}
total = len(files)

page(f'''<div class="cover-in"><div class="row g12">{{LOGO_DARK}}</div>
<div class="col g20" style="margin-top:auto"><span class="kick">LAPORAN DESAIN UI/UX · v2</span><h1 class="ct">Prapesan<br>Sistem pre order untuk UMKM Indonesia</h1>
<p class="cs">{total} layar desain: website, aplikasi owner (desktop & mobile), portal reseller, modal &amp; state, serta storyboard animasi. Palet warna mengikuti identitas selesaiin.web.id; gaya visualnya dibuat khusus untuk Prapesan.</p>
<div class="row g12">{''.join(f'<span class="cchip"><b>{len(groups[s[0]])}</b> {s[1]}</span>' for s in SECTIONS)}</div></div>
<div class="row between" style="margin-top:36px;color:#B8BFCC;font-size:12px"><span>Desember 2026 · Dokumen turunan PRD Prapesan</span><span>Dirancang &amp; dibangun oleh <b style="color:#FDE68A">selesaiin.web.id</b></span></div></div>''', 'cover')

TOC_AT = len(pages); page('')  # placeholder for TOC

page('''<h2 class="pt">Ringkasan</h2><div class="row g24 start" style="margin-top:14px">
<div class="col g12" style="flex:1.3"><p class="lead">Prapesan menggantikan kombinasi grup WhatsApp, Google Form, dan spreadsheet yang selama ini dipakai UMKM untuk menjalankan pre order (PO). Satu sistem menangani katalog dengan harga per level, tagihan DP sampai pelunasan lewat VA/QRIS, dan rekap produksi yang siap dikirim ke vendor.</p>
<p class="bs muted">Versi desain ini mengubah dua hal dari versi pertama: (1) palet warna memakai palet selesaiin.web.id (navy, krem, kuning, emas), sementara gaya visualnya milik Prapesan sendiri: Soft UI yang bersih, sudut membulat konsisten, dan bayangan lembut; (2) target utama diperluas dari brand fashion muslim ke UMKM umum yang berjualan dengan sistem PO.</p>
<div class="row g12" style="margin-top:2px">{STATS}</div></div>
<div class="paperx col g10" style="flex:1"><span class="h4">Isi laporan</span>{SECLIST}</div></div>
<h3 class="st">Target utama: UMKM yang berjualan dengan sistem PO</h3><div class="grid4">{SEG}</div>
<h3 class="st">Tiga peran pengguna</h3><div class="grid3">{ROLES}</div>''', '', 'Ringkasan')

page('''<h2 class="pt">Design system</h2><p class="bs muted">Palet warna sama dengan selesaiin.web.id; gaya visual milik Prapesan sendiri (Soft UI bersih): navy untuk aksi utama, kuning untuk sorotan, sudut 12–16 px, bayangan lembut berlapis, dan judul ber-font Outfit.</p>
<h3 class="st">Palet warna</h3><div class="row g10 wrap">{SW}</div>
<div class="row g24 start" style="margin-top:6px"><div class="col g10" style="flex:1"><h3 class="st">Tipografi</h3>{TYPO}</div>
<div class="col g10" style="flex:1"><h3 class="st">Komponen</h3>{COMP}</div></div>''', '', 'Design system')

page('''<h2 class="pt">Peta halaman & alur utama</h2><p class="bs muted">Tiga pintu masuk (website, dashboard owner, portal reseller) berbagi data yang sama. Alur inti satu siklus PO ditunjukkan di bawah.</p>
<div class="row g16 stretch" style="margin-top:14px">{MAP}</div><h3 class="st">Alur satu siklus PO</h3><div class="row g8 stretch">{FLOW}</div>''', '', 'Peta halaman')

for s, title, desc in SECTIONS:
    fl = groups[s]
    toc.append((s, title, pno[0] + 1, len(fl)))
    page(f'<div class="divi"><span class="dl-k">BAGIAN {s}</span><h2 class="dl-t">{title}</h2><p class="dl-d">{desc}</p><span class="dl-n">{len(fl)} layar</span></div>', 'secdiv', title)
    mob = [f for f in fl if Image.open(f).width <= 800]
    desk = [f for f in fl if f not in mob]
    for f in desk:
        k = key(f); t, d = CAP.get(k, (k, '')); base = os.path.basename(f)[:-4]
        im = Image.open(f); ratio = im.height / im.width
        if ratio <= 0.72:
            src, _ = jpg(f, base + '.jpg')
            page(f'<div class="ph"><span class="code">{k}</span><div class="col g2"><b class="h4">{t}</b><span class="cap muted">{d}</span></div></div><div class="shot"><img src="{src}"></div>', '', title)
        else:
            ch = 900; n = -(-im.height // ch)
            for i in range(n):
                part = im.crop((0, i * ch, im.width, min(im.height, (i + 1) * ch)))
                tmp = os.path.join(IMG, f'{base}-{i}.png'); part.save(tmp)
                src, _ = jpg(tmp, f'{base}-{i}.jpg'); os.remove(tmp)
                page(f'<div class="ph"><span class="code">{k}</span><div class="col g2"><b class="h4">{t} <span class="muted" style="font-weight:600">· bagian {i + 1}/{n}</span></b><span class="cap muted">{d if i == 0 else "Lanjutan halaman yang sama."}</span></div></div><div class="shot top"><img src="{src}"></div>', '', title)
    tall = [f for f in mob if Image.open(f).height > 1800]
    std = [f for f in mob if f not in tall]
    for i in range(0, len(std), 4):
        cells = ''
        for f in std[i:i + 4]:
            k = key(f); t, d = CAP.get(k, (k, '')); src, _ = jpg(f, os.path.basename(f)[:-4] + '.jpg', 780)
            cells += f'<div class="mcell"><div class="mimg"><img src="{src}"></div><span class="code">{k}</span><b class="ls">{t}</b><span class="cap muted">{d}</span></div>'
        page(f'<div class="mrow">{cells}</div>', '', title)
    for f in tall:
        k = key(f); t, d = CAP.get(k, (k, '')); im = Image.open(f); base = os.path.basename(f)[:-4]
        ch = 1688; n = -(-im.height // ch); cells = ''
        for i in range(n):
            part = im.crop((0, i * ch, im.width, min(im.height, (i + 1) * ch))); tmp = os.path.join(IMG, f'{base}-{i}.png'); part.save(tmp)
            src, _ = jpg(tmp, f'{base}-{i}.jpg', 780); os.remove(tmp)
            cells += f'<div class="mcell"><div class="mimg"><img src="{src}"></div><span class="cap muted">bagian {i + 1}/{n}</span></div>'
        page(f'<div class="ph"><span class="code">{k}</span><div class="col g2"><b class="h4">{t}</b><span class="cap muted">{d}</span></div></div><div class="mrow tallrow">{cells}</div>', '', title)

page('''<div class="cover-in" style="justify-content:center"><span class="kick">PENUTUP</span><h1 class="ct" style="font-size:44px;line-height:50px">Langkah berikutnya</h1>
<div class="grid3" style="margin-top:20px">
<div class="cbox"><b>1. Validasi dengan UMKM pilot</b><span>Uji 5–8 UMKM lintas kategori (fashion, kuliner, skincare) dengan prototipe klik dari layar di laporan ini.</span></div>
<div class="cbox"><b>2. Bangun MVP</b><span>Prioritas: katalog + level harga, sesi PO, checkout + VA/QRIS, rekap produksi. Lihat tab “Task MVP” di PRD.</span></div>
<div class="cbox"><b>3. Ukur & iterasi</b><span>Metrik: waktu rekap per PO, % DP lunas otomatis, jumlah chat “status pesanan” yang hilang.</span></div></div>
<div class="row between" style="margin-top:auto;color:#B8BFCC;font-size:12px"><span>Kutipan, nama usaha, dan angka di layar adalah data contoh untuk keperluan desain.</span><span>© 2026 · Dirancang &amp; dibangun oleh <b style="color:#FDE68A">selesaiin.web.id</b></span></div></div>''', 'cover', '')

tocb = '<h2 class="pt">Daftar isi</h2><div class="col g8" style="margin-top:16px">' + ''.join(f'<div class="tocr"><span class="code">{s}</span><b class="h4 grow">{t}</b><span class="muted bs">{n} layar</span><span class="dots"></span><b class="h4 tnum">hal. {p}</b></div>' for s, t, p, n in toc) + '</div>'
pages[TOC_AT] = f'<section class="pg">{tocb}<footer><span>Prapesan · Laporan Desain UI/UX</span><span>Daftar isi</span><span>Dibangun oleh <b>selesaiin.web.id</b> · 2</span></footer></section>'

open(os.path.join(OUT, 'pages.html'), 'w', encoding='utf-8').write('\n'.join(pages))
print('pages:', len(pages), 'screens:', total)

SHELL = r'''<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Prapesan — Laporan Desain UI/UX</title>
<link rel="stylesheet" href="../src/base.css"><script src="../src/ui.js"></script>
<style>
@page{size:297mm 210mm;margin:0}
html,body{background:#F7F3EA}
body{width:297mm}
.pg{position:relative;width:297mm;height:210mm;overflow:hidden;page-break-after:always;break-after:page;padding:14mm 16mm 16mm;display:flex;flex-direction:column;gap:8px;background:#F7F3EA}
.pg>footer{position:absolute;left:16mm;right:16mm;bottom:6mm;display:flex;justify-content:space-between;font-size:10px;color:#7A8191;border-top:1px solid #E0D9CA;padding-top:5px}
.cover{background:radial-gradient(90% 80% at 100% 0%,rgba(242,183,5,.18) 0%,rgba(242,183,5,0) 50%),linear-gradient(160deg,#1A294A,#14213D 60%);color:#F7F3EA;padding:18mm 20mm}
.cover-in{display:flex;flex-direction:column;height:100%}
.kick{font-size:12px;font-weight:800;letter-spacing:.12em;color:#FDE68A}
.ct{font-family:'Outfit';font-weight:800;font-size:58px;line-height:62px;letter-spacing:-.02em;max-width:900px}
.y{color:#F2B705}
.cs{font-size:16px;line-height:26px;color:#C9CFDA;max-width:760px}
.cchip{font-size:12px;padding:6px 12px;border:1px solid rgba(247,243,234,.3);border-radius:999px}.cchip b{color:#FDE68A}
.cbox{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:16px;border:1px solid rgba(247,243,234,.18);background:rgba(247,243,234,.06);font-size:13px;line-height:20px;color:#C9CFDA}.cbox b{color:#FDE68A;font-size:15px}
.pt{font-family:'Outfit';font-weight:800;font-size:30px;line-height:36px}
.st{font-family:'Outfit';font-weight:700;font-size:17px;margin-top:10px}
.lead{font-size:14px;line-height:22px}
.paperx{background:#fff;border:1px solid #E7E0D2;border-radius:16px;box-shadow:0 12px 28px -10px rgba(20,33,61,.18);padding:16px 18px}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.secdiv{background:#14213D;color:#F7F3EA;justify-content:center}
.secdiv>footer{color:#8D96A8;border-color:rgba(247,243,234,.15)}
.divi{display:flex;flex-direction:column;gap:14px;padding:0 10mm}
.dl-k{font-weight:800;letter-spacing:.14em;font-size:13px;color:#FDE68A}
.dl-t{font-family:'Outfit';font-weight:800;font-size:64px;line-height:68px;letter-spacing:-.02em}
.dl-d{font-size:17px;line-height:27px;color:#C9CFDA;max-width:720px}
.dl-n{align-self:flex-start;padding:6px 14px;border-radius:999px;background:#FDE68A;color:#14213D;font-weight:800;font-size:13px}
.ph{display:flex;gap:12px;align-items:flex-start}
.code{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:24px;padding:0 8px;border-radius:8px;background:#14213D;color:#FDE68A;font-weight:800;font-size:11px}
.shot{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;margin-bottom:6mm}
.shot.top{align-items:flex-start}
.shot img{max-width:100%;max-height:100%;border:1px solid #DCD4C3;border-radius:12px;box-shadow:0 18px 40px -14px rgba(20,33,61,.3)}
.mrow{flex:1;display:flex;gap:14px;align-items:flex-start;justify-content:center;min-height:0;margin-bottom:6mm}
.mcell{width:60mm;display:flex;flex-direction:column;gap:5px}
.mimg img{width:60mm;border-radius:18px;border:1px solid #DCD4C3;box-shadow:0 14px 30px -12px rgba(20,33,61,.3)}
.mrow .mcell .cap{line-height:15px}.mcell .code{align-self:flex-start}
.tallrow .mcell{width:52mm}.tallrow .mimg img{width:52mm}
.tocr{display:flex;align-items:center;gap:14px;padding:12px 16px;background:#fff;border:1px solid #E0D9CA;border-radius:12px}
.tocr .dots{flex:0 0 80px;border-bottom:2px dotted #B8BFCC}
.sw{width:88px;border:1px solid #14213D;border-radius:12px;overflow:hidden;background:#fff}.sw i{display:block;height:34px}.sw div{padding:5px 7px;font-size:10px;line-height:13px}
.node{background:#fff;border:1px solid #E7E0D2;border-radius:14px;padding:12px}
</style></head><body>
%PAGES%
<script>
const sw = (n, h, u) => `<div class="sw"><i style="background:${h}"></i><div><b>${n}</b><br><span class="tnum">${h}</span><br><span class="subtle">${u}</span></div></div>`;
const T = {
 LOGO_DARK: logo(true, 1.2),
 STATS: [['79', 'layar desain'], ['7', 'bagian'], ['11', 'storyboard animasi'], ['3', 'peran pengguna']].map(([a, b]) => `<div class="paperx col" style="padding:12px 16px;flex:1"><span class="pt tnum">${a}</span><span class="cap muted">${b}</span></div>`).join(''),
 SECLIST: %SECLIST%,
 SEG: [['gamis', 'rose', 'Fashion & hijab', 'PO koleksi musiman, restock per warna & ukuran, jaringan agen-reseller berjenjang.'], ['box', 'cookie', 'Kuliner & hampers', 'PO kue kering, hampers Lebaran/Natal, katering per tanggal kirim.'], ['bottle', 'mint', 'Skincare & kosmetik', 'Batch produksi maklon, harga distributor-agen-reseller.'], ['bag', 'straw', 'Kerajinan & kreatif', 'Pesanan custom, merchandise komunitas, produksi bergelombang.']].map(([k, t, n, d]) => `<div class="card col" style="overflow:hidden;border-color:#E7E0D2">${photo(k, t, 40, 0)}<div class="col g4" style="padding:10px 12px"><b class="ls">${n}</b><span class="cap muted">${d}</span></div></div>`).join(''),
 ROLES: [['chart', 'Owner UMKM', 'Butuh kepastian uang masuk & jumlah produksi tanpa menunggu admin.'], ['package', 'Admin & tim', 'Ingin rekap harian dan konfirmasi bayar selesai dalam menit.'], ['users', 'Agen & reseller', 'Mau pesan, bayar, dan cek status dari HP tanpa bolak-balik chat.']].map(([i, t, d]) => `<div class="card row g12" style="padding:12px;border-color:#E7E0D2">${icb(i, 'accent-soft', 'primary', 40, 20)}<div class="col"><b class="ls">${t}</b><span class="cap muted">${d}</span></div></div>`).join(''),
 SW: [['Navy (primer)', '#14213D', 'teks, tombol utama'], ['Navy 2', '#1A294A', 'hover, permukaan gelap'], ['Krem (latar)', '#F7F3EA', 'latar halaman'], ['Off-white', '#FDFBF6', 'seksi selang-seling'], ['Kuning sorotan', '#FDE68A', 'badge, highlight'], ['Emas aksen', '#F2B705', 'titik logo, indikator'], ['Kuning lembut', '#FCEFC2', 'nav aktif, info'], ['Teks redup', '#5B6475', 'teks sekunder'], ['Sukses', '#1F7A4D', 'lunas, berhasil'], ['Bahaya', '#B42318', 'error, hapus']].map(a => sw(...a)).join(''),
 TYPO: `<div class="paperx col g8"><span style="font-family:'Outfit';font-weight:800;font-size:34px;line-height:38px">Outfit</span><span class="cap muted">Judul & angka besar · 700 / 600 · 60 / 44 / 36 / 28 / 22 px</span><div class="divider" style="height:1px;background:#E0D9CA;margin:4px 0"></div><span style="font-size:18px;font-weight:600">Plus Jakarta Sans</span><span class="bs">Teks isi, label, tabel · 400–800 · 18 / 16 / 14 / 12 px. Angka memakai tabular-nums agar kolom harga rata.</span></div>`,
 COMP: `<div class="paperx col g12"><div class="row g10 wrap">${btn('Coba gratis 14 hari', 'primary')}${btn('Lihat demo', 'secondary')}${btn('Sorotan', 'accent')}${btn('Hapus', 'danger', { sm: 1 })}</div><div class="row g8 wrap">${badge('DP lunas', 'success')}${badge('Menunggu DP', 'warning')}${badge('Kedaluwarsa', 'danger')}${badge('Paling cocok', 'gold')}<span class="chip on">Reseller</span><span class="chip">Agen</span></div><div class="row g12">${field('Nama usaha', 'Dapur Bu Ratna', { style: 'flex:1', focus: 1 })}${field('Harga', '185.000', { pre: 'Rp', style: 'flex:1' })}</div></div>`,
 MAP: [['globe', 'Website publik', ['Beranda', 'Fitur', 'Harga', 'Demo', 'FAQ & 404']], ['chart', 'Dashboard owner', ['Beranda & laporan', 'Sesi PO & produk', 'Level harga & mitra', 'Pesanan & tagihan', 'Rekap produksi', 'Pengaturan & langganan']], ['users', 'Portal reseller', ['Gabung & masuk', 'Katalog & detail', 'Keranjang & checkout', 'Bayar VA / QRIS', 'Pesanan & tagihan', 'Akun & notifikasi']], ['phone', 'Aplikasi owner mobile', ['Beranda', 'Pesanan', 'Konfirmasi bayar', 'Buat sesi PO', 'Menu lainnya']]].map(([i, t, ls]) => `<div class="node col g8" style="flex:1;box-shadow:0 10px 24px -10px rgba(20,33,61,.2)"><span class="row g8">${icb(i, 'accent-soft', 'primary', 32, 16)}<b class="lm">${t}</b></span>${ls.map(l => `<span class="bs row g6"><i style="width:6px;height:6px;border-radius:50%;background:#F2B705"></i>${l}</span>`).join('')}</div>`).join(''),
 FLOW: [['Owner', 'Atur produk & level harga'], ['Owner', 'Buka sesi PO, bagikan link'], ['Reseller', 'Pesan dari katalog'], ['Reseller', 'Bayar DP via VA/QRIS'], ['Sistem', 'Tandai lunas & kirim notifikasi WA'], ['Owner', 'PO tutup → unduh rekap'], ['Reseller', 'Pelunasan & barang dikirim']].map(([r, t], k) => `<div class="node col g4" style="flex:1;${r === 'Sistem' ? 'background:#14213D;color:#F7F3EA' : ''}"><span class="cap" style="font-weight:800;color:${r === 'Sistem' ? '#FDE68A' : '#A16207'}">${k + 1} · ${r.toUpperCase()}</span><span class="ls">${t}</span></div>`).join(''),
};
document.body.innerHTML = document.body.innerHTML.replace(/\{([A-Z_]+)\}/g, (m, k) => T[k] ?? m);
</script></body></html>'''
seclist = "`" + ''.join(f'<div class="row g10"><span class="code">{s}</span><span class="bs grow">{t}</span><b class="cap tnum">{len(groups[s])} layar</b></div>' for s, t, _ in SECTIONS) + "`"
open(os.path.join(OUT, 'report.html'), 'w', encoding='utf-8').write(SHELL.replace('%PAGES%', '\n'.join(pages)).replace('%SECLIST%', seclist))
os.remove(os.path.join(OUT, 'pages.html'))
print('report.html written')
