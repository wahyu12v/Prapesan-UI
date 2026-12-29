<x-layouts.base title="Onboarding · Profil usaha">
    <div class="onboard">
        <header class="onboard__top">
            <x-logo />
            <div class="row gap-3 hide-mobile">
                <span class="small muted">Langkah 1 dari 4</span>
                <div style="width:160px">
                    <div class="progress" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" aria-label="Progres setup">
                        <div class="progress__bar" style="width:25%"></div>
                    </div>
                </div>
            </div>
            <a class="small semibold" href="{{ route('app.dashboard') }}">Lewati dulu</a>
        </header>
        <main class="onboard__body">
            <nav class="steps" aria-label="Langkah setup">
                <a class="step is-current" aria-current="step" href="{{ route('onboarding.profil') }}">
                    <span class="step__num">1</span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Profil usaha</span>
                        <span class="xs subtle">Nama, jenis usaha, kontak</span>
                    </span>
                </a>
                <a class="step" href="{{ route('onboarding.harga') }}">
                    <span class="step__num">2</span>
                    <span class="step__label stack" style="line-height:1.3">
                        <span class="small semibold">Level harga</span>
                        <span class="xs subtle">Agen, reseller, member</span>
                    </span>
                </a>
                <a class="step" href="{{ route('onboarding.produk') }}">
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
                    <h1 class="h1">Ceritakan usahamu</h1>
                    <p class="muted">Kami siapkan template katalog dan varian sesuai jenis usahamu.</p>
                </div>
                <fieldset class="field" style="border:0">
                    <legend class="label" style="margin-bottom:8px">Jenis usaha</legend>
                    <div class="grid grid-4 keep-2" style="gap:12px">
                        <label class="option-card" style="padding:0;overflow:hidden;gap:0;position:relative">
                            <input type="radio" name="jenis" checked>
                            <img src="/assets/img/produk/gamis-alesha.webp" alt="" loading="lazy" width="400" height="400">
                            <span class="small semibold" style="padding:10px 12px">Fashion &amp; hijab</span>
                        </label>
                        <label class="option-card" style="padding:0;overflow:hidden;gap:0;position:relative">
                            <input type="radio" name="jenis">
                            <img src="/assets/img/produk/hampers-nastar.webp" alt="" loading="lazy" width="400" height="400">
                            <span class="small semibold" style="padding:10px 12px">Kuliner &amp; hampers</span>
                        </label>
                        <label class="option-card" style="padding:0;overflow:hidden;gap:0;position:relative">
                            <input type="radio" name="jenis">
                            <img src="/assets/img/produk/serum-glow.webp" alt="" loading="lazy" width="400" height="400">
                            <span class="small semibold" style="padding:10px 12px">Skincare &amp; kosmetik</span>
                        </label>
                        <label class="option-card" style="padding:0;overflow:hidden;gap:0;position:relative">
                            <input type="radio" name="jenis">
                            <img src="/assets/img/produk/tas-anyaman.webp" alt="" loading="lazy" width="400" height="400">
                            <span class="small semibold" style="padding:10px 12px">Kerajinan &amp; lainnya</span>
                        </label>
                    </div>
                    <span class="hint">Varian otomatis: ukuran &amp; warna. Bisa diubah kapan saja.</span>
                </fieldset>
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="f-k2d7fh">Nama usaha</label>
                        <input class="input" id="f-k2d7fh" type="text" name="f-k2d7fh" value="Nurra Label">
                    </div>
                    <div class="field">
                        <label class="label" for="f-ezl2ou">Kota</label>
                        <select class="select" id="f-ezl2ou" name="f-ezl2ou">
                            <option>Pekanbaru, Riau</option>
                            <option>Bandung, Jawa Barat</option>
                            <option>Medan, Sumatera Utara</option>
                        </select>
                    </div>
                    <div class="field">
                        <label class="label" for="f-mzudql">WhatsApp usaha</label>
                        <div class="input-group">
                            <span class="input-group__addon">+62</span>
                            <input class="input" id="f-mzudql" type="tel" name="f-mzudql" value="812 3456 7890">
                        </div>
                    </div>
                    <div class="field">
                        <label class="label" for="f-c6cl9t">Instagram <span class="opt">(opsional)</span></label>
                        <div class="input-group">
                            <span class="input-group__addon">@</span>
                            <input class="input" id="f-c6cl9t" type="text" name="f-c6cl9t" value="nurralabel">
                        </div>
                    </div>
                </div>
                <label class="dropzone" style="cursor:pointer">
                    <x-icon name="upload" size="lg" />
                    <span class="small semibold" style="color:var(--text)">Unggah logo usaha</span>
                    <span class="xs">PNG atau JPG, maks. 2 MB</span>
                    <input class="sr-only" type="file" accept="image/*">
                </label>
                <div class="row between">
                    <a class="btn btn--ghost" href="{{ route('app.dashboard') }}"><span>Nanti saja</span></a>
                    <a class="btn btn--primary" href="{{ route('onboarding.harga') }}"><span>Simpan &amp; lanjut</span><x-icon name="arrowR" size="sm" /></a>
                </div>
            </section>
        </main>
    </div>
</x-layouts.base>
