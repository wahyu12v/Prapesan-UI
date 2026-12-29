<?php

namespace App\Http\Controllers\App;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Level;
use App\Models\Partner;
use App\Support\CsvExport;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PartnerController extends Controller
{
    private const PER_PAGE = 10;

    public function index(Request $request): View
    {
        return view('app.mitra', [
            'partners' => $this->filtered($request)->paginate(self::PER_PAGE)->withQueryString(),
            'total' => Partner::query()->where('status', PartnerStatus::Active)->count(),
            'pending' => Partner::query()->where('status', PartnerStatus::Pending)->count(),
            'levels' => Level::query()->orderByDesc('discount')->pluck('name'),
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        return CsvExport::download(
            'prapesan-mitra',
            ['Mitra', 'Pemilik', 'WhatsApp', 'Kota', 'Level', 'Pesanan', 'Total belanja', 'Status'],
            $this->filtered($request),
            fn (Partner $partner): array => [
                $partner->name, $partner->owner_name, $partner->phone, $partner->city, $partner->level->name,
                $partner->orders_count, (int) $partner->spending, $partner->status->value,
            ],
        );
    }

    public function show(Partner $partner): View
    {
        $orders = $partner->orders()->with('poSession:id,short_name')->latest('ordered_at')->get();
        $valid = $orders->where('status', '!=', OrderStatus::Cancelled);
        $open = $partner->invoices()->whereIn('invoices.status', InvoiceStatus::open())->oldest('due_at')->get();
        $deposits = $partner->invoices()->where('invoices.type', '!=', Invoice::SETTLEMENT)->whereNot('invoices.status', InvoiceStatus::Unpaid)->get();

        return view('app.mitra-detail', [
            'partner' => $partner->load('level'),
            'orders' => $orders->take(10),
            'orderCount' => $valid->count(),
            'spending' => (int) $valid->sum('total'),
            'averageQty' => (int) round($valid->avg('qty') ?? 0),
            'openInvoices' => $open,
            'depositTotal' => $deposits->count(),
            'depositOnTime' => $deposits->where('status', InvoiceStatus::Paid)->count(),
            'levels' => Level::query()->orderByDesc('discount')->pluck('name'),
        ]);
    }

    public function updateStatus(Request $request, Partner $partner): JsonResponse
    {
        $data = $request->validate(['status' => ['required', Rule::enum(PartnerStatus::class)]]);
        $status = PartnerStatus::from($data['status']);
        $partner->update(['status' => $status]);

        return response()->json(match ($status) {
            PartnerStatus::Active => ['title' => "{$partner->name} disetujui", 'desc' => 'Mitra sudah bisa memesan'],
            PartnerStatus::Rejected => ['title' => "Pendaftaran {$partner->name} ditolak"],
            PartnerStatus::Pending => ['title' => "Pendaftaran {$partner->name} dikembalikan"],
        });
    }

    public function updateLevel(Request $request, Partner $partner): JsonResponse
    {
        $data = $request->validate([
            'level' => ['required', Rule::exists('levels', 'name')],
            'alasan' => ['nullable', 'string', 'max:500'],
        ]);
        $partner->update(array_filter([
            'level_id' => Level::query()->where('name', $data['level'])->value('id'),
            'note' => $data['alasan'] ?? null,
        ]));

        return response()->json(['title' => "Level diubah ke {$data['level']}", 'desc' => 'Harga baru berlaku untuk pesanan berikutnya']);
    }

    /**
     * @return Builder<Partner>
     */
    private function filtered(Request $request): Builder
    {
        return Partner::query()->with('level')->withSpending()
            ->when(
                $request->filled('status'),
                fn (Builder $query) => $query->where('status', $request->string('status')->toString())->latest('joined_at'),
                fn (Builder $query) => $query->where('status', '!=', PartnerStatus::Rejected),
            )
            ->when($request->string('level')->toString(), fn (Builder $query, string $level) => $query->whereHas('level', fn (Builder $match) => $match->where('name', $level)))
            ->when($request->string('q')->trim()->toString(), fn (Builder $query, string $term) => $query->search($term))
            ->orderBy('partners.id');
    }
}
