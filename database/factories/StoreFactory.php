<?php

namespace Database\Factories;

use App\Models\Store;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Store>
 */
class StoreFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => 'Nurra Label',
            'slug' => 'nurralabel',
            'whatsapp' => '812 3456 7890',
            'city' => 'Pekanbaru, Riau',
            'description' => "Gamis & khimar syar'i harian, PO setiap bulan.",
            'payment_channels' => ['va' => true, 'qris' => true, 'transfer' => true],
        ];
    }
}
