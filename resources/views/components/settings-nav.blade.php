@props(['active'])
@php($soon = json_encode(['title' => 'Segera hadir', 'desc' => 'Menu ini belum tersedia', 'tone' => 'light']))
<nav class="sub-nav" aria-label="Pengaturan">
    <a href="{{ route('app.settings') }}" @if ($active === 'profil') aria-current="page" @endif><x-icon name="home" size="sm" />Profil toko</a>
    <a href="{{ route('app.settings') }}#bayar"><x-icon name="wallet" size="sm" />Pembayaran</a>
    <a href="#" data-toast="{{ $soon }}"><x-icon name="truck" size="sm" />Pengiriman</a>
    <a href="#" data-toast="{{ $soon }}"><x-icon name="chat" size="sm" />Notifikasi WhatsApp</a>
    <a href="{{ route('app.team') }}" @if ($active === 'tim') aria-current="page" @endif><x-icon name="users" size="sm" />Tim &amp; akses</a>
    <a href="#" data-toast="{{ $soon }}"><x-icon name="globe" size="sm" />Domain</a>
</nav>
