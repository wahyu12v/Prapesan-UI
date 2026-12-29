<?php

namespace App\Http\Controllers\App;

use App\Actions\SettleInvoice;
use App\Enums\InvoiceStatus;
use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Support\Clock;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class InvoiceController extends Controller
{
    private const PER_PAGE = 10;

    public function index(Request $request): View
    {
        $summary = fn (Builder $query): array => ['count' => (clone $query)->count(), 'amount' => (int) (clone $query)->sum('amount')];

        return view('app.tagihan', [
            'invoices' => Invoice::query()->with('order.partner:id,name')
                ->when($request->string('q')->trim()->toString(), fn (Builder $query, string $term) => $query->search($term))
                ->when($request->string('status')->toString(), fn (Builder $query, string $status) => $query->where('status', $status))
                ->latest('created_at')->latest('id')->paginate(self::PER_PAGE)->withQueryString(),
            'unpaid' => $summary(Invoice::query()->whereIn('status', [InvoiceStatus::Unpaid, InvoiceStatus::Overdue])),
            'overdue' => $summary(Invoice::query()->where('status', InvoiceStatus::Overdue)),
            'review' => $summary(Invoice::query()->where('status', InvoiceStatus::ProofReview)),
            'paid' => $summary(Invoice::query()->where('status', InvoiceStatus::Paid)->where('paid_at', '>=', Clock::now()->startOfMonth())),
        ]);
    }

    public function pay(Request $request, Invoice $invoice, SettleInvoice $settle): JsonResponse
    {
        $data = $request->validate(['method' => ['required', 'string', 'max:60']]);
        abort_unless($invoice->status->isOpen(), 409, 'Tagihan ini sudah tidak bisa dibayar. Muat ulang halaman.');

        $settle->handle($invoice, $data['method']);

        return response()->json(['title' => 'Pembayaran dicatat', 'desc' => "{$invoice->number} · {$invoice->order->partner->name} · lunas"]);
    }
}
