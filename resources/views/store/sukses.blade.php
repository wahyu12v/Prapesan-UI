@php
    $order = $invoice->order;
    $remaining = $order->total - $order->shipping_cost - $invoice->amount;
@endphp
<x-layouts.store title="Pembayaran berhasil" active="Pesanan" narrow>
    <div class="stack gap-5" style="align-items:center;text-align:center;padding:32px 0" data-confetti>
        <div class="success-burst">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
        </div>
        <h1 class="h1">{{ $invoice->isDeposit() ? 'DP diterima, pesanan aman!' : 'Pelunasan diterima!' }}</h1>
        <p class="muted" style="max-width:440px">{{ $invoice->isDeposit() ? "Pesananmu sudah masuk rekap produksi. Pengingat pelunasan dikirim lewat WhatsApp H-{$order->poSession->settlement_days} sebelum ready." : 'Pesananmu sudah lunas. Nomor resi muncul di halaman pesanan setelah barang dikirim.' }}</p>
    </div>
    <section class="card">
        <div class="card__body stack gap-3">
            <x-kv label="No. pesanan"><b>{{ $order->number }}</b></x-kv>
            <x-kv :label="$invoice->isDeposit() ? 'DP dibayar' : 'Pelunasan dibayar'">{{ rp($invoice->amount) }}</x-kv>
            @if ($invoice->isDeposit() && $settlement)
                <x-kv label="Sisa pelunasan">{{ rp($remaining) }} + ongkir</x-kv>
                <x-kv label="Jatuh tempo pelunasan">{{ $settlement->due_at->translatedFormat('j F Y') }}</x-kv>
            @endif
        </div>
    </section>
    <div class="row wrap center gap-3">
        <a class="btn btn--primary" href="{{ route('toko.orders') }}"><span>Lihat pesanan</span></a>
        <a class="btn btn--secondary" href="{{ route('toko.catalog') }}"><span>Belanja lagi</span></a>
    </div>
</x-layouts.store>
