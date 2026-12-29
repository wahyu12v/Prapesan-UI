@php
    $target = $nextLevel?->min_qty ?: 1;
    $needed = max(0, $target - $booked);
    $row = 'padding:14px 18px;border-top:1px solid var(--border)';
@endphp
<x-layouts.store title="Akun saya" active="Akun" narrow>
    <div class="card row gap-4" style="padding:20px">
        <span class="avatar avatar--lg" aria-hidden="true">{{ initials($partner->name) }}</span>
        <div class="grow">
            <div class="h3">{{ $partner->name }}</div>
            <div class="small muted">{{ $partner->maskedPhone() }} · {{ $partner->city }}</div>
        </div>
        <span class="{{ $partner->level->badgeClass() }}">{{ $partner->level->name }}</span>
    </div>
    @if ($nextLevel && $session)
        <div class="card card--flat stack gap-2" style="padding:16px 18px;background:var(--c-blue-50);border-color:#B7D0FF">
            <div class="row between"><span class="small semibold">Naik ke level {{ $nextLevel->name }}</span><span class="xs muted">{{ $booked }} / {{ $target }} pcs di PO ini</span></div>
            <x-progress :value="min(100, $booked / $target * 100)" tone="gold" />
            <span class="xs muted">{{ $needed ? "Pesan {$needed} pcs lagi di {$session->name} untuk hemat" : 'Syarat terpenuhi. Hubungi penjual untuk naik level dan hemat' }} {{ rp($nextLevel->discount - $partner->level->discount) }}/pcs.</span>
        </div>
    @endif
    <section class="card">
        <nav class="stack" aria-label="Menu akun">
            <a data-act="profile-edit" data-partner="{{ json_encode($partner->only(['name', 'owner_name', 'phone'])) }}" data-url="{{ route('toko.account.update') }}" class="row gap-3" href="#" style="padding:14px 18px"><x-icon name="user" size="sm" /><span class="grow semibold small">Profil &amp; alamat</span><x-icon name="chevR" size="sm" /></a>
            <a data-act="address-edit" data-partner="{{ json_encode($partner->only(['phone', 'postal_code', 'address', 'city', 'province'])) }}" data-url="{{ route('toko.account.update') }}" class="row gap-3" href="#" style="{{ $row }}"><x-icon name="pin" size="sm" /><span class="grow semibold small">Alamat pengiriman</span><x-icon name="chevR" size="sm" /></a>
            <a class="row gap-3" style="{{ $row }}" href="{{ route('toko.notifications') }}"><x-icon name="bell" size="sm" /><span class="grow semibold small">Notifikasi WhatsApp</span><x-icon name="chevR" size="sm" /></a>
            <a data-act="install-app" class="row gap-3" href="#" style="{{ $row }}"><x-icon name="download" size="sm" /><span class="grow semibold small">Pasang aplikasi di HP</span><x-icon name="chevR" size="sm" /></a>
            <a data-act="wa" data-phone="62{{ preg_replace('/\D/', '', $storeWhatsapp) }}" data-text="Halo Kak, saya {{ $partner->name }}, mau tanya soal PO." class="row gap-3" href="#" style="{{ $row }}"><x-icon name="chat" size="sm" /><span class="grow semibold small">Hubungi {{ $storeName }}</span><x-icon name="chevR" size="sm" /></a>
            <form method="post" action="{{ route('logout') }}">
                @csrf
                <button class="press row gap-3 w-full" type="submit" style="{{ $row }};color:var(--danger);text-align:left"><x-icon name="logout" size="sm" /><span class="grow semibold small">Keluar</span></button>
            </form>
        </nav>
    </section>
    <section class="card">
        <div class="card__head"><h2 class="h4">Notifikasi WhatsApp</h2></div>
        <div class="card__body stack gap-4">
            @foreach (['Konfirmasi pesanan & pembayaran' => true, 'Pengingat tagihan' => true, 'PO baru dibuka' => true, 'Promo & info produk' => false] as $label => $on)
                <label class="switch"><input type="checkbox" role="switch" @checked($on)><span>{{ $label }}</span></label>
            @endforeach
        </div>
    </section>
    <p class="xs subtle t-center">Ditenagai Prapesan · Dibangun oleh selesaiin.web.id</p>
</x-layouts.store>
