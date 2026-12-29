<?php

namespace App\Models;

use App\Enums\PoSessionStatus;
use Database\Factories\PoSessionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['code', 'prefix', 'name', 'short_name', 'status', 'opens_at', 'closes_at', 'ready_at', 'deposit_percent', 'deposit_hours', 'settlement_days'])]
class PoSession extends Model
{
    /** @use HasFactory<PoSessionFactory> */
    use HasFactory;

    public function getRouteKeyName(): string
    {
        return 'code';
    }

    /** Sesi yang sedang menerima pesanan. Bila ada beberapa, yang pertama dibuat dipakai toko. */
    public static function currentlyOpen(): ?self
    {
        return self::query()->where('status', PoSessionStatus::Open)->oldest('id')->first();
    }

    /**
     * @return BelongsToMany<Product, $this>
     */
    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class)->withPivot(['quota', 'is_paused']);
    }

    /**
     * @return HasMany<Order, $this>
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /** "1 – 12 Mar" atau "28 Feb – 12 Mar". */
    public function period(bool $withYear = false): string
    {
        $from = $this->opens_at->isSameMonth($this->closes_at) ? $this->opens_at->format('j') : $this->opens_at->translatedFormat('j M');

        return "{$from} – ".$this->closes_at->translatedFormat($withYear ? 'j M Y' : 'j M');
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => PoSessionStatus::class,
            'opens_at' => 'datetime',
            'closes_at' => 'datetime',
            'ready_at' => 'date',
        ];
    }
}
