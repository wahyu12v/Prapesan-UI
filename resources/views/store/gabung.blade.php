<x-layouts.base title="Gabung jadi mitra Nurra Label">
    <main class="auth-center">
        <div class="row gap-3">
            <span class="avatar avatar--lg avatar--accent" aria-hidden="true">NL</span>
            <div>
                <div class="h3">Nurra Label</div>
                <div class="xs subtle">Pekanbaru · gamis &amp; khimar syar'i</div>
            </div>
        </div>
        <div class="card card--raised auth-card stack gap-5">
            <div class="stack gap-2">
                <h1 class="h2">Gabung jadi mitra</h1>
                <p class="small muted">Daftar untuk melihat harga mitra, ikut PO, dan bayar DP langsung dari HP.</p>
            </div>
            <form class="stack gap-4" method="post" action="{{ route('toko.join.store') }}" novalidate>
                @csrf
                <x-form-field name="name" label="Nama toko / nama kamu" placeholder="Nisa Collection" maxlength="80" required />
                <x-form-field name="phone" label="No. WhatsApp" prefix="+62" type="tel" placeholder="857 1234 9988" autocomplete="tel-national" required />
                <x-form-field name="city" label="Kota" placeholder="Bandung" />
                <fieldset class="field" style="border:0">
                    <legend class="label" style="margin-bottom:6px">Daftar sebagai</legend>
                    <div class="grid grid-2" style="gap:10px">
                        <label class="option-card" style="position:relative">
                            <input type="radio" name="level" value="Reseller" @checked(old('level') !== 'Agen')>
                            <span class="semibold">Reseller</span>
                            <span class="xs muted">Langsung aktif · min. 6 pcs</span>
                        </label>
                        <label class="option-card" style="position:relative">
                            <input type="radio" name="level" value="Agen" @checked(old('level') === 'Agen')>
                            <span class="semibold">Agen</span>
                            <span class="xs muted">Perlu persetujuan · min. 30 pcs</span>
                        </label>
                    </div>
                </fieldset>
                <button class="btn btn--primary btn--lg btn--block" type="submit"><span>Daftar &amp; lihat katalog</span></button>
            </form>
            <p class="xs subtle t-center">Kode masuk dikirim lewat WhatsApp. Tanpa kata sandi.</p>
        </div>
        <span class="xs subtle">Ditenagai Prapesan · Dibangun oleh selesaiin.web.id</span>
    </main>
</x-layouts.base>
