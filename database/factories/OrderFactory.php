<?php

namespace Database\Factories;

use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'number' => 'PO-T-'.fake()->unique()->numerify('####'),
            'partner_id' => Partner::factory(),
            'po_session_id' => PoSession::factory(),
            'status' => OrderStatus::AwaitingDeposit,
            'stage' => OrderStage::Waiting,
            'qty' => 6,
            'subtotal' => 1290000,
            'discount' => 0,
            'shipping_cost' => 48000,
            'total' => 1338000,
            'courier' => 'JNE Reguler',
            'ordered_at' => now(),
        ];
    }
}
