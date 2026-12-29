<x-layouts.app title="Produk (kosong)" active="Produk">
    <x-slot:heading>
        Produk
    </x-slot>
    <x-slot:sub>
        Belum ada produk
    </x-slot>
    <x-slot:modals>
        <dialog class="modal modal--lg" id="m-import" aria-labelledby="m-import-title">
            <div class="modal__head">
                <span class="icon-box icon-box--success"><x-icon name="sheet" /></span>
                <div class="stack gap-1">
                    <h2 class="modal__title" id="m-import-title">Import produk dari Excel</h2>
                    <p class="small muted">produk-koleksi-lebaran.xlsx · 24 baris dibaca</p>
                </div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <div class="row wrap gap-2">
                    <span class="badge badge--success">22 siap diimpor</span>
                    <span class="badge badge--danger">2 perlu diperbaiki</span>
                    <span class="badge">186 varian</span>
                </div>
                <div class="card card--flat table-wrap">
                    <table class="table table--compact">
                        <thead>
                            <tr>
                                <th>Baris</th>
                                <th>Produk</th>
                                <th class="t-right">Harga Reseller</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="subtle">2</td>
                                <td class="semibold">Gamis Alesha</td>
                                <td class="t-right num">Rp 215.000</td>
                                <td><span class="row gap-1 xs semibold t-success"><x-icon name="check" size="sm" />Siap</span></td>
                            </tr>
                            <tr>
                                <td class="subtle">3</td>
                                <td class="semibold">Khimar Syar'i Nadia</td>
                                <td class="t-right num">Rp 105.000</td>
                                <td><span class="row gap-1 xs semibold t-success"><x-icon name="check" size="sm" />Siap</span></td>
                            </tr>
                            <tr style="background:var(--danger-soft)">
                                <td class="subtle">7</td>
                                <td class="semibold">Set Zahwa</td>
                                <td class="t-right num">—</td>
                                <td><span class="row gap-1 xs semibold t-danger"><x-icon name="alert" size="sm" />Harga Reseller kosong</span></td>
                            </tr>
                            <tr style="background:var(--danger-soft)">
                                <td class="subtle">15</td>
                                <td class="semibold">Gamis Kaila</td>
                                <td class="t-right num">Rp 22.900</td>
                                <td><span class="row gap-1 xs semibold t-danger"><x-icon name="alert" size="sm" />Di bawah harga Agen</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="alert alert--note">
                    <x-icon name="info" size="sm" />
                    <span>Baris bermasalah dilewati. Perbaiki di Excel lalu import ulang, atau edit manual setelahnya.</span>
                </div>
            </div>
            <div class="modal__foot">
                <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                <button class="btn btn--primary" type="button" data-close data-toast="{&quot;title&quot;:&quot;22 produk diimpor&quot;}">
                    <span>Import 22 produk</span>
                </button>
            </div>
        </dialog>
    </x-slot>

    <section class="card card--flat">
        <div class="empty" style="padding:72px 24px">
            <img src="/assets/img/3d/empty.webp" alt="" width="600" height="600" style="width:240px">
            <h2 class="h2">Tambahkan produk pertamamu</h2>
            <p>Produk dengan varian (ukuran, warna, rasa) dan harga per level. Punya daftar di Excel? Import sekaligus.</p>
            <div class="row wrap center gap-3">
                <a class="btn btn--primary" href="{{ route('app.products.create') }}"><x-icon name="plus" size="sm" /><span>Tambah produk</span></a>
                <button class="btn btn--secondary" type="button" data-open="m-import">
                    <x-icon name="upload" size="sm" />
                    <span>Import dari Excel</span>
                </button>
            </div>
            <span class="xs subtle row gap-2">
                <x-icon name="sparkle" size="sm" />
                Rata-rata UMKM selesai input 20 produk dalam 12 menit lewat import.
            </span>
        </div>
    </section>
</x-layouts.app>
