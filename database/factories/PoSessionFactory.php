<?php

namespace Database\Factories;

use App\Enums\PoSessionStatus;
use App\Models\PoSession;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PoSession>
 */
class PoSessionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $number = fake()->unique()->numberBetween(1, 999);

        return [
            'code' => "sesi-{$number}",
            'prefix' => (string) $number,
            'name' => "PO Sesi {$number}",
            'short_name' => "Sesi {$number}",
            'status' => PoSessionStatus::Open,
            'opens_at' => now()->subDays(7),
            'closes_at' => now()->addDays(4),
            'ready_at' => now()->addDays(28),
        ];
    }
}
