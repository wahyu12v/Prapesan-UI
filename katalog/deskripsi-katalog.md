# Prapesan · isian katalog selesaiin.web.id

Format mengikuti produk lain di /katalog (contoh: MejaPay). Salin per kolom ke form admin.

---

**Judul**
Prapesan - Sistem Pre Order untuk UMKM

**Kategori**
Toko Online & Kasir

**Jenis**
Sistem Lengkap *(tampilan lengkap 46 halaman; backend belum termasuk, lihat catatan di bawah)*

**Ringkasan singkat** (teks di kartu katalog, ±200 karakter)
Sistem pre order (PO) untuk UMKM: katalog reseller dengan harga per level, tagihan DP sampai pelunasan, rekap produksi per varian, dan dashboard owner. Responsif di HP dan desktop.

**Deskripsi**

Prapesan adalah sistem pre order untuk UMKM yang jualan dengan pola "pesan dulu, produksi kemudian", seperti fashion dan hijab, kue dan hampers, skincare lokal, maupun kerajinan. Pesanan yang biasanya tercecer di chat WhatsApp, Google Form, dan spreadsheet dikumpulkan ke satu tempat.

Owner mengatur produk, varian, dan harga untuk tiap level mitra (distributor, agen, reseller), lalu membuka sesi PO dengan jadwal tutup otomatis dan kuota per produk. Reseller memesan dari katalog di HP, melihat harga sesuai levelnya, lalu membayar DP lewat Virtual Account atau QRIS.

Begitu PO ditutup, rekap produksi per ukuran dan warna siap diekspor untuk vendor. Paket ini berisi 46 halaman yang sudah jadi: website promosi, pendaftaran dan onboarding, dashboard owner, serta portal reseller.

**Fitur utama**
- Harga otomatis per level mitra (distributor, agen, reseller) plus harga khusus per mitra
- Sesi PO dengan jadwal buka-tutup, hitung mundur, dan kuota per produk
- Tagihan DP, pelunasan, dan cicilan dengan pilihan bayar VA dan QRIS
- Rekap produksi per varian (ukuran × warna) yang siap diekspor ke Excel/PDF

**Yang kamu terima**
- Source code lengkap Next.js + React + TypeScript (46 halaman: website, auth, onboarding, dashboard owner, portal reseller)
- Design system siap pakai: token warna, komponen, styleguide, dan data contoh
- Panduan penyesuaian branding & deployment

**Dibangun dengan** (tag teknologi)
Next.js · React · TypeScript · GSAP · Lenis

**Harga lisensi** *(saran, sesuaikan)*
Rp1.250.000

**Jatah revisi penyesuaian**
2x

**Pembayaran**
DP 50% di awal

**Link demo**
https://prapesan-demo.vercel.app

**Foto produk**
`prapesan-katalog.jpg` (1280 × 800, formatnya sama dengan foto katalog lain)

---

### Catatan sebelum dipasang

Demo ini **front-end saja**. Login, pembayaran VA/QRIS, notifikasi WhatsApp, dan penyimpanan data masih simulasi. Deskripsi di atas menyebut fiturnya sebagai bagian dari sistem, jadi pilih salah satu:

1. **Jual sebagai tampilan/front-end:** ubah Jenis menjadi **Modul**, lalu tambahkan kalimat ini di akhir deskripsi:
   "Paket ini berisi tampilan dan alur lengkap dengan data contoh. Integrasi backend, pembayaran, dan WhatsApp dikerjakan terpisah sesuai kebutuhan."
2. **Jual sebagai sistem lengkap:** pasang hanya setelah backend selesai.
