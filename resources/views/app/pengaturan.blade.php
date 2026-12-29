@php
    $channels = [
        ['va', 'card', 'Virtual Account', 'BCA, BNI, BRI, Mandiri, Permata · Biaya Rp 4.000 / transaksi'],
        ['qris', 'qr', 'QRIS', 'Semua e-wallet & m-banking · Biaya 0,7%'],
        ['transfer', 'wallet', 'Transfer manual', 'BCA 123-456-7890 a.n. Rina Aulia · Perlu konfirmasi manual'],
    ];
@endphp
<x-layouts.app title="Pengaturan" active="Pengaturan">
    <x-slot:heading>Pengaturan</x-slot>
    <x-slot:sub>Atur toko, metode bayar, dan tim kamu.</x-slot>

    <div class="layout-aside layout-aside--left">
        <x-settings-nav active="profil" />
        <div class="stack gap-6">
            <x-panel title="Profil toko" body-class="stack gap-4" data-settings data-url="{{ route('app.settings.update') }}">
                <div class="row gap-4">
                    <span class="avatar avatar--lg avatar--accent" aria-hidden="true" @if ($store->logoUrl()) style="background:center/cover url('{{ $store->logoUrl() }}')" @endif>{{ $store->logoUrl() ? '' : initials($store->name) }}</span>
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
            <div id="bayar">
                <x-panel title="Metode pembayaran" body-class="stack gap-3" data-settings data-url="{{ route('app.settings.update') }}" data-autosave>
                    @foreach ($channels as [$key, $icon, $name, $info])
                        <div class="row wrap gap-4 card card--flat" style="padding:14px 16px">
                            <span class="icon-box icon-box--accent icon-box--sm"><x-icon :name="$icon" size="sm" /></span>
                            <div class="grow">
                                <div class="semibold">{{ $name }}</div>
                                <div class="xs subtle">{{ $info }}</div>
                            </div>
                            <label class="switch"><input type="checkbox" role="switch" name="channel_{{ $key }}" aria-label="{{ $name }}" @checked($store->payment_channels[$key] ?? true)><span></span></label>
                        </div>
                    @endforeach
                    <div class="alert alert--note"><x-icon name="info" size="sm" /><span>Dana VA &amp; QRIS dicairkan ke rekening usaha setiap hari kerja.</span></div>
                </x-panel>
            </div>
            <x-panel title="Aturan DP default" body-class="grid grid-3" body-style="gap:16px" data-settings data-url="{{ route('app.settings.update') }}" data-autosave>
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
            @if (config('prapesan.demo'))
                @owner
                    <x-panel title="Data demo" sub="Pesanan, level, keranjang, dan perubahan lain tersimpan di database." body-class="row between wrap gap-3">
                        <p class="small muted">Kembalikan semua data ke contoh awal sebelum presentasi berikutnya.</p>
                        <button class="btn btn--secondary" type="button" data-act="reset-demo" data-url="{{ route('app.settings.reset') }}" data-next="{{ route('login') }}"><span>Reset data demo</span></button>
                    </x-panel>
                @endowner
            @endif
        </div>
    </div>
</x-layouts.app>
