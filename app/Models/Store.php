<?php

namespace App\Models;

use Database\Factories\StoreFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

#[Fillable(['name', 'slug', 'whatsapp', 'city', 'description', 'logo_path', 'deposit_percent', 'deposit_hours', 'settlement_days', 'payment_channels', 'plan_period', 'plan_method', 'billing_method'])]
class Store extends Model
{
    /** @use HasFactory<StoreFactory> */
    use HasFactory;

    /**
     * Aplikasi ini melayani satu usaha, jadi hanya ada satu baris toko.
     */
    public static function current(): self
    {
        return once(fn (): self => self::query()->firstOrFail());
    }

    public function logoUrl(): ?string
    {
        return $this->logo_path ? Storage::disk('public')->url($this->logo_path) : null;
    }

    public function domain(): string
    {
        return "{$this->slug}.prapesan.id";
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['payment_channels' => 'array'];
    }
}
