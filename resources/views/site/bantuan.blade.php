<x-layouts.site title="Pusat bantuan">
    <section class="section section--tight">
        <div class="container">
            <div class="section-head section-head--left">
                <h1 class="display">Ada yang bisa kami bantu?</h1>
                <p class="lead">Panduan singkat untuk owner, admin, dan reseller. Tidak ketemu jawabannya? Tim kami siap membantu lewat WhatsApp.</p>
            </div>
            <div class="info-layout">
                <div class="stack gap-6 info-prose">
                    <section class="stack gap-2" id="memulai">
                        <h2 class="h3">Memulai</h2>
                        <div class="faq" style="margin:0">
                            <details>
                                <summary>Bagaimana cara membuka sesi PO pertama?<x-icon name="plus" /></summary>
                                <p>Masuk ke Sesi PO → Buat sesi, isi nama dan tanggal tutup, pilih produk beserta kuotanya, lalu bagikan link PO ke grup WhatsApp mitra.</p>
                            </details>
                            <details>
                                <summary>Bisakah memindahkan data dari spreadsheet?<x-icon name="plus" /></summary>
                                <p>Bisa. Unduh template Excel di halaman Produk → Import, salin datanya, lalu unggah. Tim kami juga bisa membantu saat setup awal.</p>
                            </details>
                            <details>
                                <summary>Berapa lama setup sampai siap dipakai?<x-icon name="plus" /></summary>
                                <p>Rata-rata 15 menit: profil usaha, level harga, produk pertama, lalu undang mitra.</p>
                            </details>
                        </div>
                    </section>
                    <section class="stack gap-2" id="pesanan-pembayaran">
                        <h2 class="h3">Pesanan &amp; pembayaran</h2>
                        <div class="faq" style="margin:0">
                            <details>
                                <summary>Bagaimana DP terdeteksi otomatis?<x-icon name="plus" /></summary>
                                <p>Mitra membayar lewat Virtual Account atau QRIS. Begitu dana masuk, status pesanan berubah menjadi DP lunas tanpa perlu cek mutasi.</p>
                            </details>
                            <details>
                                <summary>Mitra transfer manual, bagaimana mencatatnya?<x-icon name="plus" /></summary>
                                <p>Buka Tagihan → Catat bayar pada invoice terkait, isi nominal dan metode, lalu tandai lunas.</p>
                            </details>
                            <details>
                                <summary>Bisakah mengirim pengingat pelunasan?<x-icon name="plus" /></summary>
                                <p>Bisa, pengingat terkirim otomatis H-3 sebelum jatuh tempo. Kirim manual lewat tombol Kirim pengingat di halaman Pesanan atau Tagihan.</p>
                            </details>
                        </div>
                    </section>
                    <section class="stack gap-2" id="mitra-level-harga">
                        <h2 class="h3">Mitra &amp; level harga</h2>
                        <div class="faq" style="margin:0">
                            <details>
                                <summary>Bagaimana mitra melihat harga sesuai levelnya?<x-icon name="plus" /></summary>
                                <p>Setiap mitra masuk dengan akunnya sendiri. Katalog otomatis menampilkan harga sesuai level (Distributor, Agen, Reseller, atau Member).</p>
                            </details>
                            <details>
                                <summary>Bisakah memberi harga khusus ke satu mitra?<x-icon name="plus" /></summary>
                                <p>Bisa. Buka detail mitra atau produk, pilih Harga khusus, lalu atur harga dan masa berlakunya.</p>
                            </details>
                        </div>
                    </section>
                </div>
                <aside class="card card--dark on-dark card--pad stack gap-4 info-aside">
                    <h2 class="h3">Butuh bantuan langsung?</h2>
                    <p class="small" style="color:#D6E4FF">Senin–Sabtu, 08.00–20.00 WIB. Rata-rata dibalas dalam 5 menit.</p>
                    <a class="btn btn--accent" href="#" data-act="wa" data-text="Halo tim Prapesan, saya butuh bantuan.">Chat WhatsApp</a>
                    <a class="btn btn--secondary" href="{{ route('demo') }}">Jadwalkan demo</a>
                </aside>
            </div>
        </div>
    </section>
</x-layouts.site>
