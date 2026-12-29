<?php

namespace App\View\Composers;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\Store;
use App\Support\Clock;
use Carbon\CarbonInterface;
use Illuminate\View\View;

class AppLayoutComposer
{
    /**
     * Data sidebar dan topbar: lencana jumlah, identitas toko, dan notifikasi terbaru.
     */
    public function compose(View $view): void
    {
        $view->with([
            'store' => Store::current(),
            'pendingOrders' => Order::query()->whereIn('status', OrderStatus::pending())->count(),
            'openInvoices' => Invoice::query()->whereIn('status', [InvoiceStatus::Overdue, InvoiceStatus::ProofReview])->count(),
            'notifications' => $this->notifications(),
        ]);
    }

    /**
     * @return list<array{icon: string, tone: string, title: string, sub: string, time: string, unread: bool, href: string}>
     */
    private function notifications(): array
    {
        $now = Clock::now();
        $ago = fn ($time): string => $time ? $time->min($now)->locale('id')->diffForHumans($now, ['syntax' => CarbonInterface::DIFF_ABSOLUTE, 'short' => true]) : '';
        $paid = Invoice::query()->with('order.partner:id,name')->where('status', InvoiceStatus::Paid)->latest('paid_at')->first();
        $proof = Order::query()->with('partner:id,name')->where('status', OrderStatus::ProofReview)->latest('ordered_at')->first();
        $newOrders = Order::query()->where('ordered_at', '>=', $now->copy()->subDay());
        $applicant = Partner::query()->with('level:id,name')->where('status', PartnerStatus::Pending)->latest('joined_at')->first();

        return array_values(array_filter([
            $paid ? ['icon' => 'wallet', 'tone' => 'success', 'title' => ($paid->isDeposit() ? 'DP ' : 'Pelunasan ').rp($paid->amount).' diterima', 'sub' => "{$paid->order->partner->name} · {$paid->method}", 'time' => $ago($paid->paid_at), 'unread' => true, 'href' => route('app.invoices.index', ['q' => $paid->number])] : null,
            $proof ? ['icon' => 'eye', 'tone' => 'info', 'title' => 'Bukti transfer perlu dicek', 'sub' => "{$proof->partner->name} · {$proof->number}", 'time' => $ago($proof->proof_uploaded_at), 'unread' => true, 'href' => route('app.orders.show', $proof)] : null,
            ['icon' => 'cart', 'tone' => '', 'title' => $newOrders->count().' pesanan baru', 'sub' => '24 jam terakhir', 'time' => $ago($newOrders->clone()->latest('ordered_at')->first()?->ordered_at), 'unread' => true, 'href' => route('app.orders.index')],
            $applicant ? ['icon' => 'user', 'tone' => 'warning', 'title' => "{$applicant->name} ingin bergabung", 'sub' => "Mendaftar sebagai {$applicant->level->name}", 'time' => $ago($applicant->joined_at), 'unread' => false, 'href' => route('app.partners.index', ['status' => 'Menunggu'])] : null,
        ]));
    }
}
