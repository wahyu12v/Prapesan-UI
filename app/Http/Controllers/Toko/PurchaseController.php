<?php

namespace App\Http\Controllers\Toko;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Support\Clock;
use Illuminate\Http\Request;
use Illuminate\View\View;

class PurchaseController extends Controller
{
    public function orders(Request $request): View
    {
        $orders = $this->partner($request)->orders()->with(['poSession:id,name', 'items.product', 'invoices'])->latest('ordered_at')->get();
        [$cancelled, $valid] = $orders->partition(fn (Order $order): bool => $order->status === OrderStatus::Cancelled);
        [$completed, $running] = $valid->partition(fn (Order $order): bool => $order->stage === OrderStage::Completed);

        return view('store.pesanan', ['running' => $running, 'completed' => $completed, 'cancelled' => $cancelled]);
    }

    public function invoices(Request $request): View
    {
        $invoices = $this->partner($request)->invoices()->with('order:id,number')->where('invoices.status', '!=', InvoiceStatus::Cancelled)->get()
            ->sortBy(fn (Invoice $invoice): array => [$invoice->status->isOpen() ? 0 : 1, $invoice->status->isOpen() ? $invoice->due_at->timestamp : -$invoice->paid_at?->timestamp])->values();

        return view('store.tagihan', [
            'invoices' => $invoices,
            'open' => $invoices->filter(fn (Invoice $invoice): bool => $invoice->status->isOpen()),
        ]);
    }

    /**
     * Notifikasi disusun dari tagihan dan pesanan mitra, terbaru di atas.
     */
    public function notifications(Request $request): View
    {
        $now = Clock::now();
        $partner = $this->partner($request);
        $paid = $partner->invoices()->with('order:id,number')->where('invoices.status', InvoiceStatus::Paid)->latest('paid_at')->limit(4)->get()->toBase()->map(fn (Invoice $invoice): array => [
            'icon' => 'wallet', 'tone' => 'success', 'title' => $invoice->isDeposit() ? 'DP diterima' : 'Pelunasan diterima', 'at' => $invoice->paid_at,
            'text' => 'Pembayaran '.rp($invoice->amount)." untuk {$invoice->order->number} berhasil.", 'href' => route('toko.invoices'),
        ]);
        $due = $partner->invoices()->whereIn('invoices.status', [InvoiceStatus::Unpaid, InvoiceStatus::Overdue])->oldest('due_at')->limit(3)->get()->toBase()->map(fn (Invoice $invoice): array => [
            'icon' => 'clock', 'tone' => 'warning', 'title' => 'Tagihan menunggu pembayaran', 'at' => $invoice->created_at,
            'text' => "{$invoice->number} · bayar sebelum {$invoice->dueLabel()}.", 'href' => route('toko.payment', $invoice),
        ]);
        $shipped = $partner->orders()->where('stage', OrderStage::Shipped)->latest('ordered_at')->limit(3)->get()->toBase()->map(fn (Order $order): array => [
            'icon' => 'truck', 'tone' => '', 'title' => 'Pesanan dikirim', 'at' => $order->confirmed_at,
            'text' => "{$order->number} dikirim lewat {$order->courier}, resi {$order->tracking_number}.", 'href' => route('toko.orders'),
        ]);

        return view('store.notifikasi', ['now' => $now, 'items' => $paid->concat($due)->concat($shipped)->sortByDesc('at')->values()]);
    }

    private function partner(Request $request): Partner
    {
        return $request->attributes->get('partner');
    }
}
