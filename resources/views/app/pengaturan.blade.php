@php
    $channels = [
        ['va', 'card', 'Virtual Account', 'BCA, BNI, BRI, Mandiri, Permata', 'Biaya Rp 4.000 per transaksi'],
        ['qris', 'qr', 'QRIS', 'Semua e-wallet & m-banking', 'Biaya 0,7%'],
        ['transfer', 'wallet', 'Transfer manual', 'BCA 123-456-7890 a.n. Rina Aulia', 'Dicek dan dikonfirmasi sendiri'],
    ];
@endphp
<x-layouts.app title="Pengaturan" active="Profil & pengaturan">
    <x-slot:heading>Pengaturan</x-slot>
    <x-slot:sub>Identitas toko, metode bayar, dan aturan DP.</x-slot>

    <div class="layout-aside">
        <div class="stack gap-6">
            <x-panel title="Profil toko" sub="Tampil di halaman toko dan invoice mitra." body-class="stack gap-5" data-settings data-url="{{ route('app.settings.update') }}">
                <div class="store-id">
                    <span class="avatar avatar--lg avatar--accent" aria-hidden="true" @if ($store->logoUrl()) style="background:center/cover url('{{ $store->logoUrl() }}')" @endif>{{ $store->logoUrl() ? '' : initials($store->name) }}</span>
                    <div class="grow">
                        <div class="semibold">Logo toko</div>
                        <div class="small subtle">JPG, PNG, atau WebP, maksimal 2 MB</div>
                    </div>
                    <button data-act="choose-file" data-upload="{{ route('app.settings.update') }}" data-accept="image/png,image/jpeg,image/webp" class="btn btn--secondary btn--sm" type="button"><x-icon name="upload" size="sm" /><span>Ganti logo</span></button>
                </div>
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="t-name">Nama usaha</label>
                        <input class="input" id="t-name" type="text" name="name" value="{{ $store->name }}">
                    </div>
                    <div class="field">
                        <label class="label" for="t-slug">Alamat toko</label>
                        <div class="input-group">
                            <input class="input" id="t-slug" type="text" name="slug" value="{{ $store->slug }}">
                            <span class="input-group__addon">.prapesan.id</span>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label" for="t-whatsapp">WhatsApp usaha</label>
                        <div class="input-group">
                            <span class="input-group__addon">+62</span>
                            <input class="input" id="t-whatsapp" type="text" name="whatsapp" value="{{ $store->whatsapp }}">
                        </div>
                    </div>
                    <div class="field">
                        <label class="label" for="t-city">Kota</label>
                        <input class="input" id="t-city" type="text" name="city" value="{{ $store->city }}">
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="t-description">Deskripsi singkat</label>
                    <textarea class="textarea" id="t-description" name="description">{{ $store->description }}</textarea>
                </div>
                <x-slot:foot>
                    <div class="card__foot row" style="justify-content:flex-end"><button class="btn btn--primary" type="button" data-act="settings-save"><span>Simpan</span></button></div>
                </x-slot>
            </x-panel>
            @if (config('prapesan.demo'))
                @owner
                    <x-panel title="Data demo" sub="Pesanan, level, keranjang, dan perubahan lain tersimpan di database." body-class="row between wrap gap-3">
                        <p class="small muted">Kembalikan semua data ke contoh awal sebelum presentasi berikutnya.</p>
                        <button class="btn btn--secondary" type="button" data-act="reset-demo" data-url="{{ route('app.settings.reset') }}" data-next="{{ route('login') }}"><span>Reset data demo</span></button>
                    </x-panel>
                @endowner
            @endif
        </div>
        <div class="stack gap-6">
            <x-panel title="Metode pembayaran" sub="Perubahan langsung tersimpan." data-settings data-url="{{ route('app.settings.update') }}" data-autosave>
                <div class="switch-list">
                    @foreach ($channels as [$key, $icon, $name, $info, $fee])
                        <label class="switch-row">
                            <span class="icon-box icon-box--sm"><x-icon :name="$icon" size="sm" /></span>
                            <span class="grow">
                                <span class="switch-row__title">{{ $name }}</span>
                                <span class="switch-row__info">{{ $info }}</span>
                                <span class="switch-row__info">{{ $fee }}</span>
                            </span>
                            <span class="switch"><input type="checkbox" role="switch" name="channel_{{ $key }}" aria-label="{{ $name }}" @checked($store->payment_channels[$key] ?? true)></span>
                        </label>
                    @endforeach
                </div>
                <p class="small subtle mt-4">Dana VA &amp; QRIS dicairkan ke rekening usaha setiap hari kerja.</p>
            </x-panel>
            <x-panel title="Aturan DP" sub="Dipakai untuk sesi PO baru. Langsung tersimpan." body-class="stack gap-4" data-settings data-url="{{ route('app.settings.update') }}" data-autosave>
                @foreach ([['deposit_percent', 'Besar DP', '%'], ['deposit_hours', 'Batas bayar DP', 'jam'], ['settlement_days', 'Pelunasan', 'hari sebelum ready']] as [$name, $label, $unit])
                    <div class="field">
                        <label class="label" for="t-{{ $name }}">{{ $label }}</label>
                        <div class="input-group">
                            <input class="input" id="t-{{ $name }}" type="text" inputmode="numeric" name="{{ $name }}" value="{{ $store->$name }}">
                            <span class="input-group__addon">{{ $unit }}</span>
                        </div>
                    </div>
                @endforeach
            </x-panel>
        </div>
    </div>
</x-layouts.app>
