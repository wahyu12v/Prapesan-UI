<x-layouts.base title="Onboarding · Produk pertama">
    <div class="onboard">
        <header class="onboard__top">
            <x-logo />
            <div class="row gap-3 hide-mobile">
                <span class="small muted">Langkah 3 dari 4</span>
                <div style="width:160px">
                    <div class="progress" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Progres setup">
                        <div class="progress__bar" style="width:75%"></div>
                    </div>
                </div>
            </div>
            <a class="small semibold" href="{{ route('app.dashboard') }}">Lewati dulu</a>
        </header>
        <main class="onboard__body">
            <nav class="steps" aria-label="Langkah setup">
                <a class="step is-done" href="{{ route('onboarding.profil') }}">
                    <span class="step__num"><x-icon name="check" size="sm" /></span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Profil usaha</span>
                        <span class="xs subtle">Nama, jenis usaha, kontak</span>
                    </span>
                </a>
                <a class="step is-done" href="{{ route('onboarding.harga') }}">
                    <span class="step__num"><x-icon name="check" size="sm" /></span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Level harga</span>
                        <span class="xs subtle">Agen, reseller, member</span>
                    </span>
                </a>
                <a class="step is-current" aria-current="step" href="{{ route('onboarding.produk') }}">
                    <span class="step__num">3</span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Produk pertama</span>
                        <span class="xs subtle">Import Excel atau manual</span>
                    </span>
                </a>
                <a class="step" href="{{ route('onboarding.mitra') }}">
                    <span class="step__num">4</span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Undang mitra</span>
                        <span class="xs subtle">Bagikan link toko</span>
                    </span>
                </a>
            </nav>
            <section class="card card--pad stack gap-6" style="padding:32px">
                <div class="stack gap-2">
                    <h1 class="h1">Tambahkan produk pertama</h1>
                    <p class="muted">Pilih cara paling cepat. Semua bisa diubah nanti.</p>
                </div>
                <div class="grid grid-2" style="gap:12px">
                    <label class="option-card" style="position:relative">
                        <input type="radio" name="cara" checked>
                        <span class="icon-box icon-box--dark"><x-icon name="sheet" /></span>
                        <span class="semibold mt-2">Import dari Excel</span>
                        <span class="small muted">Paling cepat untuk banyak produk. Unduh template, isi, unggah.</span>
                    </label>
                    <label class="option-card" style="position:relative">
                        <input type="radio" name="cara">
                        <span class="icon-box icon-box--accent"><x-icon name="edit" /></span>
                        <span class="semibold mt-2">Isi manual</span>
                        <span class="small muted">Cocok kalau produk masih sedikit.</span>
                    </label>
                </div>
                <label class="dropzone" style="cursor:pointer">
                    <x-icon name="upload" size="lg" />
                    <span class="semibold" style="color:var(--text)">Tarik file Excel ke sini</span>
                    <span class="small">atau klik untuk memilih · .xlsx / .csv</span>
                    <input class="sr-only" type="file" accept=".xlsx,.csv">
                </label>
                <div class="row between wrap gap-3 card card--flat" style="padding:12px 16px">
                    <span class="icon-box icon-box--success icon-box--sm"><x-icon name="sheet" size="sm" /></span>
                    <div class="grow">
                        <div class="small semibold">produk-koleksi-lebaran.xlsx</div>
                        <div class="xs subtle">24 produk · 186 varian terbaca</div>
                    </div>
                    <span class="badge badge--success">Siap diimpor</span>
                </div>
                <a data-act="template-excel" class="small semibold row gap-2" href="#"><x-icon name="download" size="sm" />Unduh template Excel</a>
                <div class="row between">
                    <a class="btn btn--secondary" href="{{ route('onboarding.harga') }}"><x-icon name="chevL" size="sm" /><span>Kembali</span></a>
                    <a class="btn btn--primary" href="{{ route('onboarding.mitra') }}"><span>Import 24 produk</span><x-icon name="arrowR" size="sm" /></a>
                </div>
            </section>
        </main>
    </div>
</x-layouts.base>
