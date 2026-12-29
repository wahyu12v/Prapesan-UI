<x-layouts.site title="Harga" active="Harga">
    <section class="hero" style="padding-bottom:24px">
        <div class="container section-head" style="margin-bottom:0">
            <h1 class="display">Harga ramah UMKM, ada batas atasnya</h1>
            <p class="lead">Semua paket bisa dicoba gratis 14 hari. Tanpa kartu kredit.</p>
            <x-billing-toggle />
        </div>
    </section>
    <section class="section" style="padding-top:32px">
        <div class="container">
            <x-plans />
        </div>
    </section>
    <section class="section section--alt">
        <div class="container">
            <div class="section-head">
                <h2 class="h1">Detail fitur per paket</h2>
            </div>
            <div class="card">
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th style="width:40%">Fitur</th>
                                <th class="t-center">Mulai</th>
                                <th class="t-center" style="background:var(--c-blue-50)">Usaha</th>
                                <th class="t-center">Jaringan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="semibold">Produk &amp; varian</td>
                                <td class="t-center">Hingga 50</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">Tak terbatas</td>
                            </tr>
                            <tr>
                                <td class="semibold">Level harga</td>
                                <td class="t-center">3</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">5</td>
                            </tr>
                            <tr>
                                <td class="semibold">Sesi PO aktif bersamaan</td>
                                <td class="t-center">1</td>
                                <td class="t-center" style="background:var(--c-blue-50)">Tak terbatas</td>
                                <td class="t-center">3</td>
                            </tr>
                            <tr>
                                <td class="semibold">Pembayaran VA &amp; QRIS</td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">DP, cicilan, pelunasan</td>
                                <td class="t-center">DP saja</td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Rekap produksi per varian</td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Notifikasi WhatsApp otomatis</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Import Excel</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                            </tr>
                            <tr>
                                <td class="semibold">Anggota tim</td>
                                <td class="t-center">1</td>
                                <td class="t-center" style="background:var(--c-blue-50)">5</td>
                                <td class="t-center">3</td>
                            </tr>
                            <tr>
                                <td class="semibold">Pendampingan setup</td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                                <td class="t-center" style="background:var(--c-blue-50)"><span class="t-success" aria-label="Ya"><x-icon name="check" style="margin:auto" /></span></td>
                                <td class="t-center"><span class="subtle" aria-label="Tidak">—</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
    <section class="section">
        <div class="container addons">
            <div class="section-head section-head--left">
                <h2 class="h1">Butuh lebih? Tambahkan seperlunya</h2>
                <p class="lead">Semuanya opsional dan ditagih terpisah dari biaya paket.</p>
                <img class="addons__art" src="/assets/img/3d/empty.webp" alt="" width="600" height="600" loading="lazy">
            </div>
            <ul class="card addons__list">
                @foreach ([
                    ['globe', 'Domain sendiri', 'Mitra membuka toko.usahakamu.id, bukan alamat bawaan Prapesan.', 'Rp 50.000', 'per bulan'],
                    ['chat', 'Nomor WhatsApp sendiri', 'Kabar pesanan dan tagihan dikirim dari nomor usahamu.', 'Rp 75.000', 'per bulan'],
                    ['users', 'Anggota tim tambahan', 'Untuk akun admin atau gudang di luar jatah paketmu.', 'Rp 25.000', 'per orang, per bulan'],
                    ['package', 'Setup dikerjakan tim kami', 'Kami yang memasukkan produk, harga, dan data dari spreadsheet lama.', 'Rp 500.000', 'sekali bayar'],
                ] as [$icon, $name, $description, $price, $unit])
                    <li>
                        <span class="icon-box"><x-icon :name="$icon" /></span>
                        <div class="addons__text">
                            <h3 class="h4">{{ $name }}</h3>
                            <p class="muted">{{ $description }}</p>
                        </div>
                        <div class="addons__price"><b class="num">{{ $price }}</b><span class="small muted">{{ $unit }}</span></div>
                    </li>
                @endforeach
            </ul>
        </div>
    </section>
    <section class="section section--alt">
        <x-faq-section title="Soal biaya, biar jelas dari awal" :items="[
            'Bagaimana cara menghitung tagihan bulanan?' => 'Biaya tetap ditambah persentase omzet PO bulan itu. Contoh paket Usaha dengan omzet Rp 50 juta: Rp 249.000 + 0,3% (Rp 150.000) = Rp 399.000.',
            'Kalau omzet sedang tinggi, tagihannya bisa membengkak?' => 'Tidak, setiap paket punya batas atas. Paket Usaha, misalnya, paling banyak Rp 749.000 per bulan walau omzetmu ratusan juta.',
            'Apa untungnya bayar tahunan?' => 'Kamu membayar biaya tetap 10 bulan untuk dipakai 12 bulan. Persentase omzet tetap dihitung seperti biasa.',
            'Apa yang terjadi setelah uji coba 14 hari?' => 'Kamu memilih paket. Kalau tidak memilih, toko otomatis pindah ke paket Mulai. Datamu tidak hilang.',
            'Bisa berhenti kapan saja?' => 'Bisa, tanpa biaya penalti.',
        ]" />
    </section>
</x-layouts.site>
