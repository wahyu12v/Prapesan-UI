@php
    use App\Enums\InvoiceStatus;
    use App\Enums\OrderStage;
    $nextDue = $openInvoices->first();
    $minimum = $partner->level->min_qty;
@endphp
<x-layouts.app :title="$partner->name" active="Mitra">
    <x-slot:crumbs><a href="{{ route('app.partners.index') }}">Mitra</a><x-icon name="chevR" size="sm" /><span aria-current="page">{{ $partner->name }}</span></x-slot>
    <x-slot:heading>{{ $partner->name }}</x-slot>
    <x-slot:badge><span class="{{ $partner->level->badgeClass() }}">{{ $partner->level->name }}</span></x-slot>
    <x-slot:sub>{{ $partner->city }}, {{ $partner->province }} · mitra sejak {{ $partner->joined_at->translatedFormat('F Y') }}</x-slot>
    <x-slot:actions>
        <button data-act="wa" data-phone="{{ $partner->whatsappNumber() }}" data-text="Assalamualaikum Kak, ini {{ auth()->user()->firstName() }} dari Nurra Label." class="btn btn--secondary" type="button"><x-icon name="chat" size="sm" /><span>Hubungi WA</span></button>
        <button data-act="mitra-level" data-url="{{ route('app.partners.level', $partner) }}" data-options="{{ $levels->toJson() }}" data-value="{{ $partner->level->name }}" class="btn btn--primary" type="button"><x-icon name="tag" size="sm" /><span>Ubah level</span></button>
    </x-slot>
    <x-slot:modals><x-special-price-dialog :partners="[$partner->name.' · '.$partner->level->name]" /></x-slot>

    <div class="grid grid-4 keep-2">
        <x-stat label="Total belanja" icon="wallet" :note="$orderCount.' pesanan'">{{ rp_short($spending) }}</x-stat>
        <x-stat label="Sisa tagihan" icon="clock" :tone="$nextDue ? 'warning' : 'success'" :note="$nextDue ? (str_starts_with($nextDue->type, 'DP') ? 'DP' : $nextDue->type).' jatuh tempo '.Str::lcfirst($nextDue->dueLabel()) : 'tidak ada tunggakan'">{{ rp_short($openInvoices->sum('amount')) }}</x-stat>
        <x-stat label="Rata-rata per PO" icon="package" :tone="$averageQty >= $minimum ? 'success' : 'warning'" :note="$minimum ? ($averageQty >= $minimum ? 'di atas' : 'di bawah').' syarat '.$partner->level->name.' ('.$minimum.')' : 'tanpa syarat minimal'">{{ $averageQty }} pcs</x-stat>
        <x-stat label="Ketepatan bayar" icon="check" tone="success" :note="$depositOnTime.' dari '.$depositTotal.' tepat waktu'">{{ $depositTotal ? round($depositOnTime / $depositTotal * 100).'%' : '—' }}</x-stat>
    </div>
    <div class="layout-aside">
        <x-panel title="Riwayat pesanan" flush>
            <x-slot:action><a data-act="export" data-scope="card" class="card-link" href="#">Ekspor<x-icon name="chevR" size="sm" /></a></x-slot>
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr><th>No.</th><th>Sesi</th><th class="t-right">Qty</th><th class="t-right">Total</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        @forelse ($orders as $order)
                            @php($completed = $order->stage === OrderStage::Completed && $order->status !== App\Enums\OrderStatus::Cancelled)
                            <tr>
                                <td><a class="semibold" href="{{ route('app.orders.show', $order) }}">{{ $order->number }}</a></td>
                                <td class="muted">{{ $order->poSession->short_name }}</td>
                                <td class="t-right num">{{ $order->qty }}</td>
                                <td class="t-right num semibold">{{ rp($order->total) }}</td>
                                <td><x-badge :tone="$completed ? 'success' : $order->status->tone()">{{ $completed ? 'Selesai' : $order->status->value }}</x-badge></td>
                            </tr>
                        @empty
                            <x-empty-row :cols="5">Belum ada pesanan.</x-empty-row>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </x-panel>
        <div class="stack gap-6">
            <x-panel title="Kontak & alamat" body-class="stack gap-3 small">
                <span class="row gap-2"><x-icon name="phone" size="sm" />{{ $partner->maskedPhone() }}</span>
                <span class="row start gap-2"><x-icon name="pin" size="sm" />{{ $partner->address }}, {{ $partner->city }}</span>
                <span class="row gap-2"><x-icon name="user" size="sm" />PIC: {{ $partner->owner_name }}</span>
            </x-panel>
            <x-panel title="Harga khusus">
                <x-slot:action><button class="card-link" data-open="m-khusus">Tambah<x-icon name="plus" size="sm" /></button></x-slot>
                <p class="small muted">Belum ada harga khusus. Mitra ini memakai harga {{ $partner->level->name }}.</p>
            </x-panel>
            <x-panel title="Catatan internal" body-class="stack gap-2">
                <p class="small muted">{{ $partner->note ?: 'Belum ada catatan. Catatan diisi saat mengubah level.' }}</p>
            </x-panel>
        </div>
    </div>
</x-layouts.app>
