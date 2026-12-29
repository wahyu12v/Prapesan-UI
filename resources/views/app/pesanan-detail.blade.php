@php
    use App\Enums\OrderStatus;
    use App\Enums\OrderStage;

    $partner = $order->partner;
    $session = $order->poSession;
    $needsDeposit = in_array($order->status, OrderStatus::pending(), true);
    $inReview = $order->status === OrderStatus::ProofReview;
    $confirmed = in_array($order->status, OrderStatus::confirmed(), true);
    $step = $order->stage->step();
    $weight = ceil($order->items->sum(fn ($item) => $item->qty * $item->product->weight) / 1000);
    $formatTime = fn ($time) => $time?->translatedFormat('j M, H.i') ?? '—';
    $current = match (true) {
        $order->status === OrderStatus::Cancelled => null,
        $inReview => 1,
        ! $confirmed => 0,
        default => match ($order->stage) { OrderStage::Shipped, OrderStage::Completed => 4, default => 3 },
    };
    $timeline = [
        ['check', 'Pesanan dibuat', $formatTime($order->ordered_at)],
        ['image', 'Bukti DP diunggah', $formatTime($order->proof_uploaded_at)],
        ['wallet', 'DP dikonfirmasi', $formatTime($order->confirmed_at)],
        ['package', 'Produksi', 'estimasi '.$session->ready_at->copy()->subDays(10)->translatedFormat('j M')],
        ['truck', $order->stage === OrderStage::Completed ? 'Selesai' : 'Dikirim', $order->tracking_number ? "resi {$order->tracking_number}" : '—'],
    ];
@endphp
<x-layouts.app :title="$order->number" active="Pesanan">
    <x-slot:crumbs><a href="{{ route('app.orders.index') }}">Pesanan</a><x-icon name="chevR" size="sm" /><span aria-current="page">{{ $order->number }}</span></x-slot>
    <x-slot:heading>{{ $order->number }}</x-slot>
    <x-slot:badge><x-badge :tone="$order->status->tone()">{{ $order->status->value }}</x-badge></x-slot>
    <x-slot:sub>{{ $partner->name }} · {{ $partner->level->name }} · {{ $order->ordered_at->translatedFormat('j M Y, H.i') }}</x-slot>
    <x-slot:actions>
        <button data-act="print-invoice" data-invoice="{{ $deposit?->number }}" data-date="{{ $order->ordered_at->translatedFormat('j M Y') }}" data-name="{{ $partner->name }}" data-address="{{ $partner->address }}, {{ $partner->city }} {{ $partner->postal_code }}" class="btn btn--secondary" type="button"><x-icon name="printer" size="sm" /><span>Cetak invoice</span></button>
        @if ($needsDeposit)
            <button class="btn btn--primary" type="button" data-loading="DP dikonfirmasi" data-post="{{ route('app.orders.confirm', $order) }}"><x-icon name="check" size="sm" /><span>Konfirmasi DP</span></button>
        @endif
    </x-slot>

    <div class="layout-aside">
        <div class="stack gap-6">
            <x-panel title="Item pesanan" :sub="$order->qty.' pcs dari '.$order->items->unique('product_id')->count().' produk'" flush>
                <div class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr><th>Produk</th><th>Varian</th><th class="t-right">Qty</th><th class="t-right">Harga</th><th class="t-right">Subtotal</th></tr>
                        </thead>
                        <tbody>
                            @foreach ($order->items as $item)
                                <tr>
                                    <td><x-product-cell :product="$item->product" /></td>
                                    <td class="muted">{{ $item->color ? "{$item->color} · " : '' }}{{ collect($item->sizes)->map(fn ($qty, $size) => mb_strlen($size) > 3 ? "{$size} × {$qty}" : "{$size} {$qty}")->implode(', ') }}</td>
                                    <td class="t-right num">{{ $item->qty }}</td>
                                    <td class="t-right num">{{ rp($item->price) }}</td>
                                    <td class="t-right num semibold">{{ rp($item->subtotal) }}</td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
                <x-slot:foot>
                    <div class="card__foot stack gap-2">
                        <x-kv label="Subtotal">{{ rp($order->subtotal) }}</x-kv>
                        <x-kv label="Diskon jumlah (≥ 12 pcs)">{{ $order->discount ? '− ' : '' }}{{ rp($order->discount) }}</x-kv>
                        <x-kv :label="'Ongkir · '.$order->courier">{{ rp($order->shipping_cost) }}</x-kv>
                        <hr class="divider">
                        <x-kv label="Total" class="kv--total">{{ rp($order->total) }}</x-kv>
                    </div>
                </x-slot>
            </x-panel>
            <x-panel title="Bukti transfer DP" body-class="grid grid-2" body-style="gap:20px;align-items:start">
                <x-slot:action><x-badge :tone="$order->status->tone()">{{ $inReview ? 'Perlu dicek' : $order->status->value }}</x-badge></x-slot>
                <div class="dropzone" style="aspect-ratio:4/3;justify-content:center">
                    <x-icon name="image" size="lg" />
                    <span class="small">{{ $order->proof_uploaded_at ? 'bukti-transfer-bca.jpg' : 'Belum ada bukti transfer' }}</span>
                </div>
                <div class="stack gap-3">
                    <x-kv label="Nominal tagihan">{{ rp($deposit?->amount) }}</x-kv>
                    @if ($inReview)
                        <x-kv label="Nominal di bukti"><span class="t-success semibold">{{ rp($deposit?->amount) }} · cocok</span></x-kv>
                    @endif
                    <x-kv :label="$confirmed ? 'Metode' : 'Rekening tujuan'">{{ $deposit?->method ?? 'BCA 123-456-7890' }}</x-kv>
                    <x-kv label="Waktu">{{ $formatTime($order->proof_uploaded_at ?? $deposit?->paid_at) }}</x-kv>
                    @if ($confirmed)
                        <div class="alert alert--success">DP sudah dikonfirmasi. Pesanan masuk rekap produksi.</div>
                    @elseif ($order->status === OrderStatus::Cancelled)
                        <div class="alert alert--danger">Pesanan ini sudah dibatalkan.</div>
                    @elseif ($order->rejection_reason)
                        <div class="alert alert--danger">Bukti ditolak: {{ Str::lower($order->rejection_reason) }}. Menunggu mitra mengunggah ulang.</div>
                    @endif
                    @if ($inReview)
                        <div class="row gap-3 mt-2">
                            <button data-act="order-reject" data-url="{{ route('app.orders.reject', $order) }}" class="btn btn--danger btn--block" type="button"><span>Tolak</span></button>
                            <button class="btn btn--primary btn--block" type="button" data-loading="Lunas" data-post="{{ route('app.orders.confirm', $order) }}"><x-icon name="check" size="sm" /><span>Konfirmasi lunas</span></button>
                        </div>
                    @endif
                </div>
            </x-panel>
        </div>
        <div class="stack gap-6">
            <x-panel title="Status">
                <div class="timeline">
                    @foreach ($timeline as $index => [$icon, $label, $time])
                        <div @class(['timeline__item', 'is-done' => $current === null ? $index === 0 : ($index < $current || $order->stage === OrderStage::Completed), 'is-current' => $index === $current && $order->stage !== OrderStage::Completed])>
                            <span class="timeline__dot"><x-icon :name="$icon" size="sm" /></span>
                            <div>
                                <div class="small semibold">{{ $label }}</div>
                                <div class="xs subtle">{{ $time }}</div>
                            </div>
                        </div>
                    @endforeach
                </div>
            </x-panel>
            <x-panel title="Pembayaran" body-class="stack gap-3">
                <x-kv :label="$deposit?->type ?? 'DP'">{{ rp($deposit?->amount) }}</x-kv>
                <x-kv label="Pelunasan">{{ rp($order->total - $deposit?->amount) }}</x-kv>
                <x-kv label="Jatuh tempo pelunasan">{{ ($settlement?->due_at ?? $session->ready_at->copy()->subDays($session->settlement_days))->translatedFormat('j M Y') }}</x-kv>
            </x-panel>
            <x-panel title="Pengiriman" body-class="stack gap-2 small">
                <span class="semibold">{{ $partner->name }} · {{ $partner->maskedPhone() }}</span>
                <span class="muted">{{ $partner->address }}, {{ $partner->city }}, {{ $partner->province }} {{ $partner->postal_code }}</span>
                <span class="row gap-2 muted"><x-icon name="truck" size="sm" />{{ $order->courier }} · {{ $weight }} kg</span>
                @if ($order->note)
                    <span class="muted">Catatan: {{ $order->note }}</span>
                @endif
            </x-panel>
        </div>
    </div>
</x-layouts.app>
