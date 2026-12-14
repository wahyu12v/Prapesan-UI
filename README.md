# Prapesan · Website demo (Next.js)

Versi Next.js dari front-end Prapesan. Isinya 46 halaman: website publik, autentikasi, onboarding, dashboard owner (`/app`), dan portal reseller (`/toko`). Semuanya **tanpa backend**: data di layar adalah data contoh, dan login, pembayaran, serta simpan data hanya disimulasikan untuk demonstrasi ke klien.

Dibangun oleh **selesaiin.web.id**.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```powershell
npm install
npm run dev        # http://localhost:3000
```

Build untuk hosting:

```powershell
npm run build      # menghasilkan folder out/ (situs statis)
```

Folder `out/` bisa diunggah ke hosting statis mana pun. Situs demo sudah terhubung ke Vercel (proyek `prapesan-demo`); untuk memperbarui:

```powershell
npx vercel deploy --prod
```

Folder `design/` dan `web/` tidak ikut di-upload (lihat `.vercelignore`).

Halaman yang berguna saat demo:

- `/sitemap`: daftar semua halaman
- `/styleguide`: semua komponen dan token desain
- `/app`: dashboard owner (Ctrl+K membuka pencarian cepat)
- `/toko`: portal reseller (paling bagus dibuka di HP)

## Struktur

```
src/, public/            aplikasi Next.js (detail di bawah)
design/                  pipeline laporan desain: mockup (src/), screenshot (png/),
                         laporan (report/, Prapesan-Laporan-Desain-UI.pdf), galeri index.html
                         · render ulang: node design/render.mjs → python design/build_report.py → node design/pdf.mjs
web/                     versi HTML statis lama (acuan awal, tidak dipakai Next.js)
```

```
src/
├─ app/                  satu folder = satu rute (page.tsx)
│  ├─ layout.tsx         <html>, font (next/font), CSS global, <Interactions/>
│  ├─ page.tsx, fitur/, harga/, demo/, not-found.tsx      website publik
│  ├─ masuk/, daftar/, lupa-sandi/, verifikasi/, onboarding-*/
│  ├─ app/               dashboard owner (19 halaman)
│  ├─ toko/              portal reseller (11 halaman)
│  └─ styleguide/, sitemap/
├─ components/
│  ├─ SiteShell.tsx      header + footer website
│  ├─ AppShell.tsx       sidebar, topbar, notifikasi, command palette
│  ├─ StoreShell.tsx     header toko + tabbar bawah
│  ├─ Interactions.tsx   semua interaksi demo (modal, toast, tab, countdown, …)
│  ├─ Motion.tsx        orkestrator animasi (GSAP + Lenis), mati bila "kurangi gerakan" aktif
│  ├─ Icon.tsx, Logo.tsx
├─ motion/              core (token gerak), smooth-scroll (Lenis), transitions (keluar/masuk halaman),
│                        landing (hero, reveal, marquee, magnetik), dashboard (pill menu, grafik), store (terbang ke keranjang)
├─ lib/icons.json        path ikon Lucide
└─ styles/               tokens.css (tema), base, components, layouts,
                         motion.css (pendukung efek GSAP + mikro-interaksi hover/tekan)
public/assets/img/       gambar produk contoh (SVG placeholder)
```

## Cara kerja interaksi

Halaman ditulis sebagai server component biasa. Perilakunya dipicu atribut `data-*` di markup dan dijalankan oleh `components/Interactions.tsx`, yang aktif lagi setiap kali pindah halaman:

| Atribut | Fungsi |
|---|---|
| `data-open="id"` / `data-close` | buka/tutup `<dialog>` (modal & bottom sheet) |
| `data-toast='{"title","desc","tone"}'` | tampilkan toast |
| `data-tabs`, `data-chip-group`, `data-qty` | tab, chip filter, stepper jumlah |
| `data-copy="teks"` | salin ke clipboard |
| `data-countdown`, `data-countup` | hitung mundur, angka berjalan |
| `data-loading="Teks" data-href="/rute"` | tombol memuat → berhasil → pindah halaman |
| `form[data-demo="/rute"]` | form demo: validasi lalu pindah halaman |
| `data-otp`, `data-calc`, `data-select-all`, `data-filter-list` | OTP, kalkulator harga, pilih semua, filter |

## Langkah berikutnya (saat backend siap)

1. Pecah markup halaman menjadi komponen (`<Button>`, `<StatCard>`, `<StatusBadge>`, …) dan ambil datanya dari API, bukan teks statis.
2. Ganti perilaku `data-*` dengan state React per fitur, misalnya keranjang, filter pesanan, dan form.
3. Hapus `output: 'export'` di `next.config.ts` kalau butuh API route, middleware (subdomain toko), atau autentikasi.
4. Ganti gambar placeholder di `public/assets/img/produk` dengan foto asli.
