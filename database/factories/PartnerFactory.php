<?php

namespace Database\Factories;

use App\Enums\PartnerStatus;
use App\Models\Level;
use App\Models\Partner;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Partner>
 */
class PartnerFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'level_id' => Level::factory(),
            'name' => 'Butik '.fake()->unique()->firstNameFemale().' '.fake()->numberBetween(1, 9999),
            'owner_name' => fake()->name('female'),
            'phone' => fake()->numerify('08## #### ####'),
            'address' => 'Jl. Melati No. '.fake()->numberBetween(1, 200),
            'city' => 'Bandung',
            'province' => 'Jawa Barat',
            'postal_code' => fake()->numerify('4####'),
            'status' => PartnerStatus::Active,
            'joined_at' => now()->subMonths(3),
        ];
    }

    public function pending(): static
    {
        return $this->state(['status' => PartnerStatus::Pending]);
    }
}
