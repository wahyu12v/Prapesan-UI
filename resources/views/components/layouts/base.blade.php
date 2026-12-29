@props(['title' => null, 'role' => null])
<!DOCTYPE html>
<html lang="id" @if ($role) data-role="{{ $role }}" @endif>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#F3F5F9">
    <meta name="description" content="Prapesan: sistem pre order untuk UMKM Indonesia.">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title ? "{$title} · Prapesan" : 'Prapesan' }}</title>
    <link rel="icon" href="{{ asset('icon.svg') }}" type="image/svg+xml">
    {{-- Sebelum halaman tampil: tandai animasi aktif. Bila JS gagal, tanda dilepas setelah 2,5 detik. --}}
    <script>(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('mo');setTimeout(function(){if(!window.__moReady)d.classList.remove('mo')},2500)}catch(e){}})()</script>
    @vite(['resources/css/app.css', 'resources/js/app.ts'])
</head>
<body>
    {{ $slot }}
    @if (session('toast'))
        <script type="application/json" id="flash-toast">@json(session('toast'))</script>
    @endif
</body>
</html>
