@php
    $tabs = [
        ['Berjalan', $running, 'package', 'accent', 'Belum ada pesanan yang berjalan.'],
        ['Selesai', $completed, 'package', 'accent', 'Pesanan yang sudah diterima muncul di sini.'],
        ['Dibatalkan', $cancelled, 'check', 'success', 'Tidak ada pesanan yang dibatalkan.'],
    ];
@endphp
<x-layouts.store title="Pesanan saya" active="Pesanan">
    <h1 class="h1">Pesanan saya</h1>
    <div class="tabs" role="tablist" data-tabs>
        @foreach ($tabs as $index => [$label, $orders])
            <button class="tab" role="tab" type="button" id="o-t{{ $index }}" aria-controls="o-p{{ $index }}" aria-selected="{{ $index ? 'false' : 'true' }}" @if ($index) tabindex="-1" @endif>{{ $label }} @if ($orders->isNotEmpty())<span class="count">{{ $orders->count() }}</span>@endif</button>
        @endforeach
    </div>
    @foreach ($tabs as $index => [$label, $orders, $icon, $tone, $empty])
        <div @class(['stack gap-3' => $orders->isNotEmpty()]) id="o-p{{ $index }}" role="tabpanel" aria-labelledby="o-t{{ $index }}" @if ($index) hidden @endif>
            @forelse ($orders as $order)
                <x-order-card :$order />
            @empty
                <div class="card empty">
                    <span class="icon-box icon-box--{{ $tone }} icon-box--lg icon-box--round"><x-icon :name="$icon" /></span>
                    <p>{{ $empty }}</p>
                </div>
            @endforelse
        </div>
    @endforeach
</x-layouts.store>
