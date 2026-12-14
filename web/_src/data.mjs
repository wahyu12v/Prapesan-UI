// Data contoh (fiktif) untuk prototipe. Struktur sengaja mirip respons API nantinya.
// Juga diekspor ke web/data/contoh.json oleh build.mjs.
export const toko = { nama: 'Nurra Label', slug: 'nurralabel', kota: 'Pekanbaru, Riau', paket: 'Usaha', ujiCobaSisa: 9 };

export const levels = [
  { nama: 'Distributor', potongan: 50000, syarat: 'min. 100 pcs / PO', mitra: 4 },
  { nama: 'Agen', potongan: 40000, syarat: 'min. 30 pcs / PO', mitra: 13 },
  { nama: 'Reseller', potongan: 24000, syarat: 'min. 6 pcs / PO', mitra: 38 },
  { nama: 'Member', potongan: 0, syarat: 'tanpa minimal', mitra: 10 },
];

export const produk = [
  { slug: 'gamis-alesha', nama: 'Gamis Alesha', kategori: 'Gamis', varian: '5 warna × 4 ukuran', eceran: 239000, reseller: 215000, kuota: 600, terpesan: 548, status: 'Aktif', badge: 'PO' },
  { slug: 'khimar-nadia', nama: "Khimar Syar'i Nadia", kategori: 'Khimar', varian: '4 warna', eceran: 119000, reseller: 105000, kuota: 250, terpesan: 196, status: 'Aktif', badge: 'PO' },
  { slug: 'set-zahwa', nama: 'Set Zahwa', kategori: 'Set', varian: '3 warna × 3 ukuran', eceran: 349000, reseller: 319000, kuota: 150, terpesan: 88, status: 'Aktif', badge: 'PO' },
  { slug: 'pashmina-voal', nama: 'Pashmina Voal', kategori: 'Hijab', varian: '12 warna', eceran: 45000, reseller: 39000, kuota: 400, terpesan: 96, status: 'Aktif', badge: 'Ready' },
  { slug: 'hampers-nastar', nama: 'Hampers Nastar Premium', kategori: 'Hampers', varian: '3 paket', eceran: 210000, reseller: 185000, kuota: 200, terpesan: 132, status: 'Aktif', badge: 'PO' },
  { slug: 'serum-glow', nama: 'Serum Glow 20 ml', kategori: 'Skincare', varian: '1 varian', eceran: 89000, reseller: 72000, kuota: 500, terpesan: 210, status: 'Aktif', badge: 'PO' },
  { slug: 'gamis-kaila', nama: 'Gamis Kaila Linen', kategori: 'Gamis', varian: '4 warna × 4 ukuran', eceran: 259000, reseller: 229000, kuota: 200, terpesan: 0, status: 'Draf', badge: 'Segera' },
  { slug: 'khimar-aisyah', nama: 'Khimar Aisyah Jersey', kategori: 'Khimar', varian: '6 warna', eceran: 99000, reseller: 85000, kuota: 300, terpesan: 0, status: 'Draf', badge: 'Segera' },
];

export const mitra = [
  { nama: 'Toko Zahwa', inisial: 'TZ', level: 'Distributor', kota: 'Medan', pesanan: 14, belanja: 186400000, status: 'Aktif' },
  { nama: 'Annisa Hijab', inisial: 'AH', level: 'Agen', kota: 'Pekanbaru', pesanan: 9, belanja: 48200000, status: 'Aktif' },
  { nama: 'Nisa Collection', inisial: 'NC', level: 'Reseller', kota: 'Bandung', pesanan: 11, belanja: 21700000, status: 'Aktif' },
  { nama: 'Butik Mawar', inisial: 'BM', level: 'Reseller', kota: 'Padang', pesanan: 6, belanja: 8950000, status: 'Aktif' },
  { nama: 'Rumah Gamis Ummi', inisial: 'RU', level: 'Agen', kota: 'Makassar', pesanan: 7, belanja: 31200000, status: 'Aktif' },
  { nama: 'Hanifa Shop', inisial: 'HS', level: 'Reseller', kota: 'Solo', pesanan: 4, belanja: 6300000, status: 'Aktif' },
  { nama: 'Laila Store', inisial: 'LS', level: 'Reseller', kota: 'Surabaya', pesanan: 0, belanja: 0, status: 'Menunggu' },
];

export const pesanan = [
  { no: 'PO-2B-0253', mitra: 'Nisa Collection', inisial: 'NC', level: 'Reseller', qty: 12, total: 2122000, status: 'DP lunas', tgl: '8 Mar, 10.24' },
  { no: 'PO-2B-0248', mitra: 'Nisa Collection', inisial: 'NC', level: 'Reseller', qty: 9, total: 1890000, status: 'DP lunas', tgl: '8 Mar, 10.42' },
  { no: 'PO-2B-0247', mitra: 'Annisa Hijab', inisial: 'AH', level: 'Agen', qty: 36, total: 7560000, status: 'Menunggu DP', tgl: '8 Mar, 09.15' },
  { no: 'PO-2B-0246', mitra: 'Toko Zahwa', inisial: 'TZ', level: 'Distributor', qty: 120, total: 24300000, status: 'Cek bukti', tgl: '7 Mar, 21.03' },
  { no: 'PO-2B-0245', mitra: 'Butik Mawar', inisial: 'BM', level: 'Reseller', qty: 5, total: 945000, status: 'Lunas', tgl: '7 Mar, 19.50' },
  { no: 'PO-2B-0244', mitra: 'Rumah Gamis Ummi', inisial: 'RU', level: 'Agen', qty: 30, total: 6270000, status: 'DP lunas', tgl: '7 Mar, 14.22' },
  { no: 'PO-2B-0243', mitra: 'Fitri Outfit', inisial: 'FO', level: 'Member', qty: 2, total: 478000, status: 'Kedaluwarsa', tgl: '6 Mar, 08.10' },
  { no: 'PO-2B-0242', mitra: 'Hanifa Shop', inisial: 'HS', level: 'Reseller', qty: 10, total: 2180000, status: 'Lunas', tgl: '6 Mar, 07.48' },
];

export const sesi = [
  { nama: 'PO Lebaran · Batch 2', kode: 'lebaran-2', status: 'Dibuka', periode: '1 – 12 Mar', terpesan: 832, kuota: 1000, omzet: 157900000, mitra: 63 },
  { nama: 'Hijab Voal Restock', kode: 'voal-restock', status: 'Dibuka', periode: '1 – 20 Mar', terpesan: 96, kuota: 400, omzet: 3700000, mitra: 18 },
  { nama: 'Hampers Lebaran', kode: 'hampers', status: 'Dijadwalkan', periode: '15 – 25 Mar', terpesan: 0, kuota: 200, omzet: 0, mitra: 0 },
  { nama: 'Koleksi Syawal', kode: 'syawal', status: 'Draf', periode: '1 – 10 Apr', terpesan: 0, kuota: 750, omzet: 0, mitra: 0 },
  { nama: 'PO Lebaran · Batch 1', kode: 'lebaran-1', status: 'Ditutup', periode: '1 – 14 Feb', terpesan: 980, kuota: 1000, omzet: 184600000, mitra: 58 },
];

export const tagihan = [
  { no: 'INV-0418', mitra: 'Nisa Collection', jenis: 'DP 50%', po: 'PO-HV-0087', nominal: 408000, jatuh: 'Besok, 15.30', status: 'Belum dibayar' },
  { no: 'INV-0412', mitra: 'Nisa Collection', jenis: 'DP 50%', po: 'PO-2B-0253', nominal: 1061000, jatuh: '8 Mar', status: 'Lunas' },
  { no: 'INV-0399', mitra: 'Toko Zahwa', jenis: 'DP 50%', po: 'PO-2B-0246', nominal: 12150000, jatuh: '8 Mar', status: 'Cek bukti' },
  { no: 'INV-0390', mitra: 'Annisa Hijab', jenis: 'DP 50%', po: 'PO-2B-0247', nominal: 3780000, jatuh: 'Hari ini, 23.59', status: 'Jatuh tempo' },
  { no: 'INV-0388', mitra: 'Rumah Gamis Ummi', jenis: 'Pelunasan', po: 'PO-1B-0171', nominal: 3135000, jatuh: '2 Apr', status: 'Terjadwal' },
  { no: 'INV-0381', mitra: 'Hanifa Shop', jenis: 'Pelunasan', po: 'PO-1B-0166', nominal: 1090000, jatuh: '28 Feb', status: 'Lunas' },
];

export const rekap = [
  ['Dusty Rose', '#C98C9A', 24, 56, 41, 30],
  ['Sage', '#9DB09A', 18, 40, 44, 22],
  ['Navy', '#2F3B5C', 12, 31, 35, 19],
  ['Mocca', '#A47D5B', 20, 38, 29, 12],
  ['Broken White', '#E9E2D3', 9, 22, 18, 9],
];
