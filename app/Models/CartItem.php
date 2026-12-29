<?php

namespace App\Models;

use Database\Factories\CartItemFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['partner_id', 'product_id', 'color', 'sizes'])]
class CartItem extends Model
{
    /** @use HasFactory<CartItemFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<Partner, $this>
     */
    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    /**
     * @return BelongsTo<Product, $this>
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function qty(): int
    {
        return array_sum($this->sizes);
    }

    public function subtotal(Level $level): int
    {
        return collect($this->sizes)->map(fn (int $qty, string $size): int => $qty * $this->product->priceFor($level, $size))->sum();
    }

    public function bulkDiscount(): int
    {
        return $this->qty() >= Product::BULK_QTY ? $this->qty() * Product::BULK_DISCOUNT : 0;
    }

    /**
     * Ubah jumlah total: tambahan masuk ke ukuran terakhir, pengurangan diambil dari ukuran paling belakang.
     */
    public function setQty(int $qty): void
    {
        $sizes = $this->sizes;
        $difference = $qty - $this->qty();

        if ($difference > 0) {
            $sizes[array_key_last($sizes)] += $difference;
        }

        foreach (array_reverse(array_keys($sizes)) as $size) {
            if ($difference >= 0) {
                break;
            }

            $taken = min($sizes[$size], -$difference);
            $sizes[$size] -= $taken;
            $difference += $taken;
        }

        $this->sizes = array_filter($sizes) ?: [array_key_first($sizes) => 0];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['sizes' => 'array'];
    }
}
