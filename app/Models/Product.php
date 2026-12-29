<?php

namespace App\Models;

use App\Enums\ProductStatus;
use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['slug', 'name', 'category', 'image', 'description', 'price', 'discount_factor', 'weight', 'colors', 'sizes', 'size_surcharges', 'variant_label', 'quota', 'sold', 'status', 'is_orderable', 'is_new'])]
class Product extends Model
{
    /** @use HasFactory<ProductFactory> */
    use HasFactory, SoftDeletes;

    public const CATEGORIES = ['Gamis', 'Khimar', 'Hijab', 'Set', 'Hampers', 'Skincare'];

    /** Diskon jumlah: beli minimal sekian pcs per produk, potong sekian rupiah per pcs. */
    public const BULK_QTY = 12;

    public const BULK_DISCOUNT = 5000;

    /** Warna yang dikenal beserta kode untuk contoh warna di toko dan rekap. */
    public const SWATCHES = [
        'Dusty Rose' => '#C98C9A', 'Sage' => '#9DB09A', 'Navy' => '#2F3B5C', 'Mocca' => '#A47E62', 'Broken White' => '#EAEEF5',
        'Hitam' => '#24282F', 'Maroon' => '#7A2E3A', 'Terracotta' => '#B5654A', 'Lilac' => '#B9A6CF', 'Olive' => '#7B8052',
        'Abu Muda' => '#C4CAD3', 'Milo' => '#8A6A55', 'Butter' => '#EBDCA8', 'Denim' => '#5B7598',
    ];

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * @return HasMany<OrderItem, $this>
     */
    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Potongan level ditulis untuk produk acuan (faktor 1); produk lebih murah mendapat potongan sebanding.
     */
    public function priceFor(?Level $level, ?string $size = null): int
    {
        $discount = (int) round(($level?->discount ?? 0) * (float) $this->discount_factor, -3);

        return max(0, $this->price - $discount) + (int) ($this->size_surcharges[$size] ?? 0);
    }

    public function imageUrl(): string
    {
        return "/assets/img/produk/{$this->image}.webp";
    }

    public function filledPercent(): float
    {
        return $this->quota > 0 ? min(100, $this->sold / $this->quota * 100) : 0;
    }

    public function remaining(): int
    {
        return max(0, $this->quota - $this->sold);
    }

    /**
     * @param  Builder<Product>  $query
     */
    public function scopeVisible(Builder $query): void
    {
        $query->where('status', ProductStatus::Active);
    }

    /**
     * @param  Builder<Product>  $query
     */
    public function scopeSearch(Builder $query, string $term): void
    {
        $query->whereAny(['name', 'category'], 'like', "%{$term}%");
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'colors' => 'array',
            'sizes' => 'array',
            'size_surcharges' => 'array',
            'status' => ProductStatus::class,
            'is_orderable' => 'boolean',
            'is_new' => 'boolean',
        ];
    }
}
