@php
    use App\Enums\InvoiceStatus;
    $remind = ['title' => "Pengingat terkirim untuk {$unpaid['count']} tagihan", 'desc' => 'Simulasi, WhatsApp belum tersambung', 'tone' => 'light'];
@endphp
<x-layouts.app title="Tagihan" active="Tagihan">
    <x-slot:heading>Tagihan</x-slot>
    <x-slot:sub>Invoice DP dan pelunasan untuk semua mitra.</x-slot>
    <x-slot:actions>
        <button class="btn btn--secondary" type="button" data-toast="{{ json_encode($remind) }}"><x-icon name="chat" size="sm" /><span>Kirim pengingat massal</span></button>
    </x-slot>
    <x-slot:modals>
        <dialog class="modal" id="m-bayar" aria-labelledby="m-bayar-title">
            <div class="modal__head">
                <span class="icon-box icon-box--accent"><x-icon name="wallet" /></span>
                <div class="stack gap-1">
                    <h2 class="modal__title" id="m-bayar-title">Catat pembayaran manual</h2>
                    <p class="small muted"></p>
                </div>
                <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
            </div>
            <div class="modal__body">
                <div class="row between card card--flat" style="padding:12px 14px;background:var(--surface-2)">
                    <span class="small muted">Sisa tagihan</span>
                    <span class="h4 num"></span>
                </div>
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="bayar-nominal">Nominal diterima</label>
                        <div class="input-group">
                            <span class="input-group__addon">Rp</span>
                            <input class="input" id="bayar-nominal" type="text" readonly>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label" for="bayar-tanggal">Tanggal</label>
                        <input class="input" id="bayar-tanggal" type="date" value="{{ App\Support\Clock::now()->toDateString() }}" readonly>
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="bayar-metode">Metode</label>
                    <select class="select" id="bayar-metode">
                        <option value="Transfer BCA">Transfer BCA 123-456-7890</option>
                        <option>Transfer Mandiri</option>
                        <option>Tunai</option>
                    </select>
                </div>
            </div>
            <div class="modal__foot">
                <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                <button data-act="pay-confirm" class="btn btn--primary" type="button" data-close><x-icon name="check" size="sm" /><span>Tandai lunas</span></button>
            </div>
        </dialog>
    </x-slot>

    <div class="grid grid-4 keep-2">
        <x-stat label="Belum dibayar" icon="clock" tone="warning" :note="$unpaid['count'].' tagihan'">{{ rp_short($unpaid['amount']) }}</x-stat>
        <x-stat label="Jatuh tempo" icon="alert" tone="danger" :note="$overdue['count'].' tagihan'">{{ rp_short($overdue['amount']) }}</x-stat>
        <x-stat label="Perlu dicek" icon="eye" note="bukti transfer manual">{{ $review['count'] }}</x-stat>
        <x-stat label="Lunas bulan ini" icon="check" tone="success" :note="$paid['count'].' tagihan'">{{ rp_short($paid['amount']) }}</x-stat>
    </div>
    <section class="card">
        <div class="toolbar">
            <x-search-field placeholder="Cari invoice atau mitra…" />
            <x-param-chips param="status" :options="['Belum dibayar', 'Jatuh tempo', 'Cek bukti', 'Terjadwal', 'Lunas']" />
        </div>
        <div data-part="list">
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>Invoice</th><th>Mitra</th><th>Jenis</th><th class="t-right">Nominal</th><th>Jatuh tempo</th><th>Status</th><th></th></tr>
                    </thead>
                    <tbody>
                        @forelse ($invoices as $invoice)
                            <tr>
                                <td class="semibold">{{ $invoice->number }}</td>
                                <td>{{ $invoice->order->partner->name }}</td>
                                <td class="muted">{{ $invoice->type }}</td>
                                <td class="t-right num semibold">{{ rp($invoice->amount) }}</td>
                                <td @class(['small', 't-danger semibold' => $invoice->status === InvoiceStatus::Overdue, 'muted' => $invoice->status !== InvoiceStatus::Overdue])>{{ $invoice->status === InvoiceStatus::Paid ? 'Dibayar '.$invoice->paid_at?->translatedFormat('j M').($invoice->method ? " · {$invoice->method}" : '') : $invoice->dueLabel() }}</td>
                                <td><x-badge :tone="$invoice->status->tone()">{{ $invoice->status->value }}</x-badge></td>
                                <td>
                                    @if ($invoice->status->isOpen())
                                        <button class="btn btn--secondary btn--sm" type="button" data-open="m-bayar" data-url="{{ route('app.invoices.pay', $invoice) }}" data-label="{{ $invoice->number }} · {{ $invoice->order->partner->name }} · {{ $invoice->type }}" data-amount="{{ rp($invoice->amount) }}"><span>Catat bayar</span></button>
                                    @else
                                        <a class="icon-btn" style="width:32px;height:32px;border:0" aria-label="Lihat pesanan {{ $invoice->order->number }}" href="{{ route('app.orders.show', $invoice->order) }}"><x-icon name="chevR" size="sm" /></a>
                                    @endif
                                </td>
                            </tr>
                        @empty
                            <x-empty-row :cols="7" />
                        @endforelse
                    </tbody>
                </table>
            </div>
            <x-pager :paginator="$invoices" />
        </div>
    </section>
</x-layouts.app>
