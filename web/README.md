# Prapesan · Front-end patokan (HTML + CSS + JS)

Front-end statis untuk Prapesan, sistem pre order untuk UMKM. Folder ini **tidak terikat framework**: HTML biasa, CSS dengan variabel, dan JavaScript vanilla tanpa dependensi. Tujuannya menjadi acuan tampilan dan perilaku sebelum dipindahkan ke **Next.js** atau **Laravel**.

Dibangun oleh **selesaiin.web.id**.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis dari folder ini:

```powershell
python -m http.server 8765
```

Lalu buka http://localhost:8765. Halaman **`sitemap.html`** berisi daftar semua 46 halaman. **`styleguide.html`** berisi semua komponen.

Untuk mengubah halaman, **edit file di `_src/`, bukan file `.html` hasil build**, lalu bangun ulang (butuh Node 18+):

```powershell
node _src/build.mjs
```

## Struktur

```
web/
├─ index.html, fitur.html, harga.html, demo.html, 404.html   website publik
├─ masuk.html, daftar.html, lupa-sandi.html, verifikasi.html   autentikasi
├─ onboarding-*.html                                         setup awal 4 langkah + selesai
├─ app/        dashboard owner (19 halaman)
├─ toko/       portal reseller, mobile-first (11 halaman)
├─ styleguide.html, sitemap.html
├─ assets/
│  ├─ css/tokens.css       warna, font, radius, bayangan, durasi (ubah tema di sini)
│  ├─ css/base.css         reset, tipografi, utilitas layout (.row .stack .grid-3 …)
│  ├─ css/components.css   tombol, form, kartu, tabel, modal, toast, dll.
│  ├─ css/layouts.css      header situs, auth, sidebar dashboard, toko, tabbar HP
│  ├─ js/app.js            semua interaksi, digerakkan atribut data-*
│  └─ img/produk/*.svg     gambar produk contoh (ganti dengan foto asli)
├─ data/contoh.json        data contoh (produk, mitra, pesanan, sesi, tagihan, rekap)
└─ _src/                   generator: komponen (lib.mjs), data, dan halaman
```

## Konvensi

- **Token dulu.** Semua warna dan ukuran memakai variabel dari `tokens.css`. Navy `#14213D` adalah warna aksi utama. Kuning `#FDE68A` dan emas `#F2B705` hanya untuk sorotan.
- **Nama kelas BEM ringan:** `.card`, `.card__head`, `.btn--primary`, `.is-active`.
- **Breakpoint:** 639px (HP), 767px (tabbar toko dan sticky bar), 899px (menu situs), 1023px (sidebar dashboard jadi drawer).
- **Aksesibilitas:** label form selalu terlihat, `aria-label` di tombol ikon, fokus terlihat, `prefers-reduced-motion` dihormati, `<dialog>` native untuk modal.

## API interaksi (`assets/js/app.js`)

| Atribut | Fungsi |
|---|---|
| `data-open="id"` / `data-close` | buka/tutup `<dialog>` (modal & bottom sheet) |
| `data-toast='{"title","desc","tone","action"}'` | tampilkan toast; juga `Prapesan.toast({...})` |
| `data-tabs` + `role="tab"` + `aria-controls` | tab dengan navigasi panah |
| `data-chip-group="single\|multi"` | chip filter |
| `data-qty` | stepper jumlah − / + |
| `data-copy="teks"` | salin ke clipboard + toast |
| `data-countdown="ISO\|detik"` | hitung mundur jam:menit:detik |
| `data-countup="184.2" data-prefix data-suffix data-decimals` | angka berjalan |
| `data-password-toggle` | tampilkan/sembunyikan sandi |
| `data-loading="Teks sukses" data-href` | tombol loading → sukses (→ pindah halaman) |
| `data-otp` | input OTP otomatis pindah kotak |
| `data-calc` | kalkulator biaya paket di halaman harga |
| `data-select-all="#bar"` | pilih semua baris + bar aksi massal |
| `data-filter-list="#id"` + `data-filter-item` | filter teks sederhana |
| `data-menu-toggle`, `data-sidebar-toggle` | menu HP & drawer sidebar |
| `data-confetti` | konfeti saat halaman dibuka |
| `Ctrl/⌘ + K` | command palette di dashboard |

Semua perilaku ini cuma demo di sisi klien. Simpan data, login, dan pembayaran nantinya ditangani backend.

## Porting ke Next.js (App Router)

1. **Token:** salin isi `tokens.css` ke `app/globals.css`. Kalau memakai Tailwind, petakan ke `@theme` (v4) atau `theme.extend` (v3): `colors.navy = var(--c-navy)`, `borderRadius.lg = var(--r-lg)`, dan seterusnya. `components.css` dan `layouts.css` bisa diimpor apa adanya dulu, lalu dipecah per komponen (CSS Modules) bertahap.
2. **Font:** `next/font/google` untuk `Outfit` dan `Plus_Jakarta_Sans`, pasang ke variabel `--font-display` / `--font-body`.
3. **Komponen:** setiap fungsi di `_src/lib.mjs` menjadi satu komponen React dengan props yang sama:
   `btn()` → `<Button variant size icon>`, `field()` → `<Field>`, `badge()`/`status()` → `<Badge>`/`<StatusBadge>`, `modal()` → `<Modal>` (pakai `<dialog>` + `useRef().showModal()`), `stat()` → `<StatCard>`, `tabs()` → `<Tabs>`.
   Ikon: `lucide-react`. Nama ikon di `icons.json` sama dengan nama Lucide, kecuali `chevR` = `ChevronRight`, `arrowR` = `ArrowRight`, `cart` = `ShoppingCart`, `sheet` = `FileSpreadsheet`, `qr` = `QrCode`, `chat` = `MessageCircle`.
4. **Layout:** `sitePage` → `app/(site)/layout.tsx`, `appPage` → `app/(app)/app/layout.tsx` (sidebar + topbar), `storePage` → `app/(toko)/[slug]/layout.tsx`. Portal toko memakai subdomain (`nurralabel.prapesan.id`), ditangani lewat `middleware.ts`.
5. **Interaksi:** perilaku `app.js` diganti state React. Toast bisa memakai `sonner`. Countdown dan countup menjadi hook kecil. Data diambil dari API, dan `data/contoh.json` bisa dipakai sebagai mock.

## Porting ke Laravel (Blade)

1. **Aset:** pindahkan `assets/css/*` ke `resources/css/` dan `app.js` ke `resources/js/`, lalu muat dengan `@vite([...])`. Gambar ke `public/`.
2. **Layout:** `resources/views/layouts/site.blade.php`, `app.blade.php` (sidebar/topbar dengan `@yield('content')`), dan `toko.blade.php`.
3. **Komponen Blade:** setiap fungsi `lib.mjs` menjadi komponen anonim di `resources/views/components/`. Contoh: `<x-btn variant="primary" icon="plus">Buka PO baru</x-btn>`, `<x-field label="Nama usaha" name="nama" />`, `<x-status :value="$pesanan->status" />`, `<x-modal id="m-tutup-po" title="…">`. Ikon lewat paket `blade-lucide-icons` atau komponen `<x-ic name="…"/>` yang membaca `icons.json`.
4. **Interaksi:** `app.js` bisa langsung dipakai karena hanya membaca atribut `data-*`. Kalau tim memakai Alpine/Livewire, ganti bertahap per fitur (misalnya `x-data` untuk tab dan qty).
5. **Rute:** `/` publik, `/app/*` untuk owner (middleware auth + tenant), dan `{toko}.prapesan.id` untuk reseller (route domain).

## Yang belum termasuk

- Backend, autentikasi, dan integrasi pembayaran (VA, QRIS) serta WhatsApp.
- Foto produk asli. Gambar SVG di `assets/img/produk` hanya placeholder.
- Testimoni dan logo UMKM di landing masih **ilustrasi**. Ganti dengan pengguna pilot yang sudah memberi izin.
