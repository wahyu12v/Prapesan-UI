<?php

namespace App\Models;

use Database\Factories\LevelFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'discount', 'min_qty'])]
class Level extends Model
{
    /** @use HasFactory<LevelFactory> */
    use HasFactory;

    /**
     * @return HasMany<Partner, $this>
     */
    public function partners(): HasMany
    {
        return $this->hasMany(Partner::class);
    }

    /** Warna lencana level di tabel mitra. */
    public function badgeClass(): string
    {
        return match ($this->name) {
            'Distributor' => 'badge badge--gold badge--plain',
            'Agen' => 'badge badge--primary badge--plain',
            default => 'badge badge--plain',
        };
    }
}
