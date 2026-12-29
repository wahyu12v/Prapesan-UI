@props(['order'])
@php
    use App\Enums\OrderStage;
    use App\Enums\OrderStatus;

    $cancelled = $order->status === OrderStatus::Cancelled;
    $confirmed = in_array($order->status, OrderStatus::confirmed(), true);
    $current = $confirmed ? $order->stage->step() ?: 1 : 0;
    [$label, $tone] = match (true) {
        $cancelled || ! $confirmed => [$order->status->value, $order->status->tone()],
        $order->stage === OrderStage::Completed => ['Selesai', 'success'],
        $order->stage === OrderStage::Shipped => ['Dikirim', 'info'],
        default => [$order->status->value, $order->status->tone()],
    };
    $due = $order->status === OrderStatus::AwaitingDeposit ? $order->invoices->first(fn ($invoice) => $invoice->isDeposit() && $invoice->status->isOpen()) : null;
@endphp
<article class="card stack gap-4" style="padding:16px 18px">
    <div class="row between wrap gap-2">
        <div class="row gap-3">
            <img class="thumb" src="{{ $order->items->first()?->product->imageUrl() }}" alt="" loading="lazy" width="400" height="400">
            <div>
                <div class="semibold">{{ $order->number }}</div>
                <div class="xs subtle">{{ $order->poSession->name }} · {{ $order->qty }} pcs</div>
            </div>
        </div>
        <div class="row gap-3"><x-badge :$tone>{{ $label }}</x-badge><span class="price">{{ rp($order->total) }}</span></div>
    </div>
    @unless ($cancelled)
        <div class="track" aria-label="Progres pesanan">
            @foreach (['Dibayar', 'Produksi', 'Dikirim', 'Selesai'] as $index => $step)
                <div @class(['track__step', 'is-done' => $index < $current, 'is-current' => $index === $current])><i></i><span>{{ $step }}</span></div>
            @endforeach
        </div>
    @endunless
    @if ($due)
        <div class="row between wrap gap-2 alert alert--warning" style="margin:0">
            <x-icon name="clock" size="sm" />
            <span class="grow">Bayar DP sebelum {{ $due->due_at->translatedFormat('j M, H.i') }} atau pesanan dibatalkan otomatis.</span>
            <a class="btn btn--primary btn--sm" href="{{ route('toko.payment', $due) }}"><span>Bayar DP</span></a>
        </div>
    @endif
    @if ($order->stage === OrderStage::Shipped && $order->tracking_number)
        <div class="row gap-2 small muted">
            <x-icon name="truck" size="sm" />
            {{ $order->courier }} · resi
            <b class="mono">{{ $order->tracking_number }}</b>
            <button class="semibold" type="button" data-copy="{{ $order->tracking_number }}">Salin</button>
        </div>
    @endif
</article>
