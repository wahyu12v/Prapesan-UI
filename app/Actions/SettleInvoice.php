<?php

namespace App\Actions;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Models\Invoice;
use App\Support\Clock;
use Illuminate\Support\Facades\DB;

class SettleInvoice
{
    /**
     * Tandai tagihan lunas dan majukan status pesanannya. DP lunas membuat tagihan pelunasan.
     */
    public function handle(Invoice $invoice, string $method): Invoice
    {
        return DB::transaction(function () use ($invoice, $method): Invoice {
            $invoice = Invoice::query()->lockForUpdate()->findOrFail($invoice->id);

            if (! $invoice->status->isOpen()) {
                return $invoice;
            }

            $now = Clock::now();
            $invoice->update(['status' => InvoiceStatus::Paid, 'paid_at' => $now, 'method' => $method]);

            $order = $invoice->order;

            if (! $invoice->isDeposit()) {
                $order->update(['status' => OrderStatus::Paid]);

                return $invoice;
            }

            $order->update(['status' => OrderStatus::DepositPaid, 'stage' => OrderStage::Production, 'confirmed_at' => $now, 'rejection_reason' => null]);
            if ($order->total <= $invoice->amount) {
                $order->update(['status' => OrderStatus::Paid]);

                return $invoice;
            }

            $order->invoices()->create([
                'number' => Invoice::nextNumber(),
                'type' => Invoice::SETTLEMENT,
                'amount' => $order->total - $invoice->amount,
                'status' => InvoiceStatus::Scheduled,
                'due_at' => $order->poSession->ready_at->copy()->subDays($order->poSession->settlement_days)->setTime(23, 59),
            ]);

            return $invoice;
        });
    }
}
