<?php

namespace App\Models;

use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use Database\Factories\OrderFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['number', 'partner_id', 'po_session_id', 'status', 'stage', 'qty', 'subtotal', 'discount', 'shipping_cost', 'total', 'courier', 'tracking_number', 'note', 'rejection_reason', 'ordered_at', 'proof_uploaded_at', 'confirmed_at'])]
class Order extends Model
{
    /** @use HasFactory<OrderFactory> */
    use HasFactory;

    public function getRouteKeyName(): string
    {
        return 'number';
    }

    /**
     * @return BelongsTo<Partner, $this>
     */
    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    /**
     * @return BelongsTo<PoSession, $this>
     */
    public function poSession(): BelongsTo
    {
        return $this->belongsTo(PoSession::class);
    }

    /**
     * @return HasMany<OrderItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * @return HasMany<Invoice, $this>
     */
    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }

    /**
     * Pesanan yang sudah dihitung sebagai omzet.
     *
     * @param  Builder<Order>  $query
     */
    public function scopeConfirmed(Builder $query): void
    {
        $query->whereIn('orders.status', OrderStatus::confirmed());
    }

    /**
     * @param  Builder<Order>  $query
     */
    public function scopeSearch(Builder $query, string $term): void
    {
        $query->where(function (Builder $match) use ($term): void {
            $match->where('number', 'like', "%{$term}%")
                ->orWhereHas('partner', fn (Builder $partner) => $partner->where('name', 'like', "%{$term}%"));
        });
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => OrderStatus::class,
            'stage' => OrderStage::class,
            'ordered_at' => 'datetime',
            'proof_uploaded_at' => 'datetime',
            'confirmed_at' => 'datetime',
        ];
    }
}
