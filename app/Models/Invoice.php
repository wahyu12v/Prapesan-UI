<?php

namespace App\Models;

use App\Enums\InvoiceStatus;
use App\Support\Clock;
use Database\Factories\InvoiceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['number', 'order_id', 'type', 'amount', 'status', 'due_at', 'paid_at', 'method'])]
class Invoice extends Model
{
    /** @use HasFactory<InvoiceFactory> */
    use HasFactory;

    public const SETTLEMENT = 'Pelunasan';

    public function getRouteKeyName(): string
    {
        return 'number';
    }

    /**
     * @return BelongsTo<Order, $this>
     */
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public static function nextNumber(): string
    {
        return 'INV-'.str_pad((string) ((int) self::query()->max('id') + 1), 4, '0', STR_PAD_LEFT);
    }

    public function isDeposit(): bool
    {
        return $this->type !== self::SETTLEMENT;
    }

    /**
     * @param  Builder<Invoice>  $query
     */
    public function scopeOpen(Builder $query): void
    {
        $query->whereIn('invoices.status', InvoiceStatus::open());
    }

    /**
     * @param  Builder<Invoice>  $query
     */
    public function scopeSearch(Builder $query, string $term): void
    {
        $query->where(function (Builder $match) use ($term): void {
            $match->where('number', 'like', "%{$term}%")
                ->orWhereHas('order', fn (Builder $order) => $order->search($term));
        });
    }

    /** "Hari ini, 23.59", "Besok, 15.30", atau "2 Apr". */
    public function dueLabel(): string
    {
        $today = Clock::now()->startOfDay();

        return match (true) {
            $this->status === InvoiceStatus::Paid => $this->due_at->translatedFormat('j M'),
            $this->due_at->isSameDay($today) => 'Hari ini, '.$this->due_at->format('H.i'),
            $this->due_at->isSameDay($today->copy()->addDay()) => 'Besok, '.$this->due_at->format('H.i'),
            default => $this->due_at->translatedFormat('j M'),
        };
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['status' => InvoiceStatus::class, 'due_at' => 'datetime', 'paid_at' => 'datetime'];
    }
}
