# Prapesan

Sistem pre order untuk UMKM: sesi PO, harga per level mitra, DP dan pelunasan, rekap produksi, dan portal reseller.
Dibangun dengan Laravel 13, Blade, TypeScript, Vite, dan SQLite.

## Menjalankan

Butuh PHP 8.5, Composer, dan Node.js.

```bash
composer run setup              # pasang dependensi, siapkan .env, migrasi, build aset
php artisan migrate:fresh --seed # isi data dummy (menghapus isi database)
php artisan storage:link
php artisan serve               # http://localhost:8000
```

Saat mengubah CSS atau TypeScript, jalankan `npm run dev` di terminal kedua atau `npm run build` setelah selesai.

## Akun contoh

Semua kata sandi: `password`.

| Peran | Email |
| --- | --- |
| Owner | rina@nurralabel.id |
| Admin | sarah@nurralabel.id |
| Gudang | dimas@nurralabel.id |
| Reseller | nisa.collection@mitra.test (999 lainnya berpola sama) |

Halaman `/masuk` juga punya tombol masuk cepat untuk Owner dan Admin. Tombol itu hanya ada pada mode demo.

## Mode demo

Di `.env`:

- `PRAPESAN_DEMO=true` menampilkan tombol masuk cepat, membuka `/toko` tanpa login sebagai mitra contoh, menerima pembayaran simulasi, dan menyediakan tombol reset data.
- `PRAPESAN_DEMO_DATE=2027-03-08` mengunci tanggal agar cocok dengan data dummy.

Di server sungguhan: isi `PRAPESAN_DEMO=false`, kosongkan `PRAPESAN_DEMO_DATE`, `APP_DEBUG=false`, dan jangan jalankan seeder.

## Tes

```bash
php artisan test
```
