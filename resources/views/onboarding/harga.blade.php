<x-layouts.base title="Onboarding · Level harga">
    <div class="onboard">
        <header class="onboard__top">
            <x-logo />
            <div class="row gap-3 hide-mobile">
                <span class="small muted">Langkah 2 dari 4</span>
                <div style="width:160px">
                    <div class="progress" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Progres setup">
                        <div class="progress__bar" style="width:50%"></div>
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
                <a class="step is-current" aria-current="step" href="{{ route('onboarding.harga') }}">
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
                    <h1 class="h1">Atur level harga</h1>
                    <p class="muted">Level menentukan harga yang dilihat setiap mitra. Urutan dari harga termurah.</p>
                </div>
                <div class="card card--flat">
                    <div class="table-wrap">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Nama level</th>
                                    <th>Potongan dari eceran</th>
                                    <th>Syarat</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="subtle">1</td>
                                    <td><input class="input" style="height:38px;width:150px" aria-label="Nama level 1" value="Distributor"></td>
                                    <td>
                                        <div class="input-group" style="width:170px">
                                            <span class="input-group__addon">− Rp</span>
                                            <input class="input" style="height:36px" aria-label="Potongan Distributor" value="50.000">
                                        </div>
                                    </td>
                                    <td><span class="small muted">min. 100 pcs</span></td>
                                    <td><button data-act="level-row-remove" class="icon-btn" aria-label="Hapus level Distributor" style="width:34px;height:34px"><x-icon name="trash" size="sm" /></button></td>
                                </tr>
                                <tr>
                                    <td class="subtle">2</td>
                                    <td><input class="input" style="height:38px;width:150px" aria-label="Nama level 2" value="Agen"></td>
                                    <td>
                                        <div class="input-group" style="width:170px">
                                            <span class="input-group__addon">− Rp</span>
                                            <input class="input" style="height:36px" aria-label="Potongan Agen" value="40.000">
                                        </div>
                                    </td>
                                    <td><span class="small muted">min. 30 pcs</span></td>
                                    <td><button data-act="level-row-remove" class="icon-btn" aria-label="Hapus level Agen" style="width:34px;height:34px"><x-icon name="trash" size="sm" /></button></td>
                                </tr>
                                <tr>
                                    <td class="subtle">3</td>
                                    <td><input class="input" style="height:38px;width:150px" aria-label="Nama level 3" value="Reseller"></td>
                                    <td>
                                        <div class="input-group" style="width:170px">
                                            <span class="input-group__addon">− Rp</span>
                                            <input class="input" style="height:36px" aria-label="Potongan Reseller" value="24.000">
                                        </div>
                                    </td>
                                    <td><span class="small muted">min. 6 pcs</span></td>
                                    <td><button data-act="level-row-remove" class="icon-btn" aria-label="Hapus level Reseller" style="width:34px;height:34px"><x-icon name="trash" size="sm" /></button></td>
                                </tr>
                                <tr>
                                    <td class="subtle">4</td>
                                    <td><input class="input" style="height:38px;width:150px" aria-label="Nama level 4" value="Member"></td>
                                    <td>
                                        <div class="input-group" style="width:170px">
                                            <span class="input-group__addon">− Rp</span>
                                            <input class="input" style="height:36px" aria-label="Potongan Member" value="0">
                                        </div>
                                    </td>
                                    <td><span class="small muted">tanpa minimal</span></td>
                                    <td><button data-act="level-row-remove" class="icon-btn" aria-label="Hapus level Member" style="width:34px;height:34px"><x-icon name="trash" size="sm" /></button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div style="padding:12px 16px"><button data-act="level-row-add" class="btn btn--ghost btn--sm" type="button"><x-icon name="plus" size="sm" /><span>Tambah level</span></button></div>
                </div>
                <div class="alert alert--note">
                    <x-icon name="info" size="sm" />
                    <span>Contoh: harga eceran Rp 239.000 → Reseller Rp 215.000, Agen Rp 199.000, Distributor Rp 189.000.</span>
                </div>
                <div class="row between">
                    <a class="btn btn--secondary" href="{{ route('onboarding.profil') }}"><x-icon name="chevL" size="sm" /><span>Kembali</span></a>
                    <a class="btn btn--primary" href="{{ route('onboarding.produk') }}"><span>Simpan &amp; lanjut</span><x-icon name="arrowR" size="sm" /></a>
                </div>
            </section>
        </main>
    </div>
</x-layouts.base>
