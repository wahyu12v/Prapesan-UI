<?php

namespace Database\Factories;

use App\Enums\InvoiceStatus;
use App\Models\Invoice;
use App\Models\Order;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Invoice>
 */
class InvoiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'number' => 'INV-T'.fake()->unique()->numerify('####'),
            'order_id' => Order::factory(),
            'type' => 'DP 50%',
            'amount' => 645000,
            'status' => InvoiceStatus::Unpaid,
            'due_at' => now()->addDay(),
        ];
    }
}
