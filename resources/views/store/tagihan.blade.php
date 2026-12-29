@php
    use App\Enums\InvoiceStatus;
    $nearest = $open->first(fn ($invoice) => $invoice->status !== InvoiceStatus::ProofReview);
@endphp
<x-layouts.store title="Tagihan saya" active="Tagihan">
    <h1 class="h1">Tagihan</h1>
    <div class="card card--dark on-dark row wrap between gap-4" style="padding:22px 24px">
        <div>
            <div class="xs" style="color:#D6E4FF">Total belum dibayar</div>
            <div class="h1 num" style="color:var(--accent)">{{ rp($open->sum('amount')) }}</div>
            <div class="xs" style="color:#D6E4FF">{{ $nearest ? $open->count().' tagihan · terdekat jatuh tempo '.Str::lcfirst($nearest->dueLabel()) : 'Semua tagihan sudah beres' }}</div>
        </div>
        @if ($nearest)
            <a class="btn btn--accent" href="{{ route('toko.payment', $nearest) }}"><span>{{ $open->count() > 1 ? 'Bayar yang terdekat' : 'Bayar sekarang' }}</span></a>
        @endif
    </div>
    <div class="stack gap-3">
        @forelse ($invoices as $invoice)
            @php($paid = $invoice->status === InvoiceStatus::Paid)
            <article class="card row wrap between gap-3" style="padding:16px 18px">
                <div class="row gap-3">
                    <span class="icon-box icon-box--{{ $invoice->status->tone() }} icon-box--sm"><x-icon :name="$paid ? 'check' : 'receipt'" size="sm" /></span>
                    <div>
                        <div class="semibold">{{ $invoice->number }}</div>
                        <div class="xs subtle">{{ $invoice->type }} · {{ $invoice->order->number }} · {{ $paid ? 'Dibayar '.$invoice->paid_at?->translatedFormat('j M') : $invoice->dueLabel() }}</div>
                    </div>
                </div>
                <div class="row gap-3">
                    <x-badge :tone="$invoice->status->tone()">{{ $invoice->status->value }}</x-badge>
                    <span class="price">{{ rp($invoice->amount) }}</span>
                    @if ($paid)
                        <button data-act="print-receipt" data-number="{{ $invoice->number }}" data-name="{{ $partner->name }}" data-purpose="{{ $invoice->type }} {{ $invoice->order->number }}" data-method="{{ $invoice->method }}" data-amount="{{ rp($invoice->amount) }}" data-date="{{ $invoice->paid_at?->translatedFormat('j F Y') }}" class="btn btn--ghost btn--sm" type="button"><x-icon name="download" size="sm" /><span>Kuitansi</span></button>
                    @elseif ($invoice->status !== InvoiceStatus::ProofReview)
                        <a class="btn btn--primary btn--sm" href="{{ route('toko.payment', $invoice) }}"><span>Bayar</span></a>
                    @endif
                </div>
            </article>
        @empty
            <div class="card empty">
                <span class="icon-box icon-box--success icon-box--lg icon-box--round"><x-icon name="check" /></span>
                <p>Belum ada tagihan.</p>
            </div>
        @endforelse
    </div>
</x-layouts.store>
