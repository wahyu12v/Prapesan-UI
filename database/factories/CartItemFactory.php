<?php

namespace Database\Factories;

use App\Models\CartItem;
use App\Models\Partner;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CartItem>
 */
class CartItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'partner_id' => Partner::factory(),
            'product_id' => Product::factory(),
            'color' => 'Sage',
            'sizes' => ['M' => 6],
        ];
    }
}
