<?php

namespace App\Models;

use App\Enums\OrderStatus;
use App\Enums\PartnerStatus;
use Database\Factories\PartnerFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable(['level_id', 'name', 'owner_name', 'phone', 'address', 'city', 'province', 'postal_code', 'status', 'note', 'joined_at'])]
class Partner extends Model
{
    /** @use HasFactory<PartnerFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<Level, $this>
     */
    public function level(): BelongsTo
    {
        return $this->belongsTo(Level::class);
    }

    /**
     * @return HasOne<User, $this>
     */
    public function user(): HasOne
    {
        return $this->hasOne(User::class);
    }

    /**
     * @return HasMany<Order, $this>
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /**
     * @return HasManyThrough<Invoice, Order, $this>
     */
    public function invoices(): HasManyThrough
    {
        return $this->hasManyThrough(Invoice::class, Order::class);
    }

    /**
     * @return HasMany<CartItem, $this>
     */
    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Jumlah pesanan dan total belanja, tanpa pesanan batal.
     *
     * @param  Builder<Partner>  $query
     */
    public function scopeWithSpending(Builder $query): void
    {
        $notCancelled = fn (Builder $orders) => $orders->where('status', '!=', OrderStatus::Cancelled);

        $query->withCount(['orders' => $notCancelled])->withSum(['orders as spending' => $notCancelled], 'total');
    }

    /**
     * @param  Builder<Partner>  $query
     */
    public function scopeSearch(Builder $query, string $term): void
    {
        $query->whereAny(['name', 'owner_name', 'city', 'phone'], 'like', "%{$term}%");
    }

    /** Nomor dengan empat angka tengah disamarkan, seperti di desain. */
    public function maskedPhone(): string
    {
        $parts = explode(' ', $this->phone);
        $parts[1] = '••••';

        return implode(' ', $parts);
    }

    public function whatsappNumber(): string
    {
        return '62'.ltrim(preg_replace('/\D/', '', $this->phone), '0');
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['status' => PartnerStatus::class, 'joined_at' => 'datetime'];
    }
}
