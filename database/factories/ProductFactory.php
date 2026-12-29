<?php

namespace Database\Factories;

use App\Enums\ProductStatus;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = 'Gamis '.fake()->unique()->firstNameFemale().' '.fake()->numberBetween(1, 9999);

        return [
            'slug' => Str::slug($name),
            'name' => $name,
            'category' => 'Gamis',
            'image' => 'gamis-alesha',
            'description' => 'Katun rayon premium, busui-friendly.',
            'price' => 239000,
            'discount_factor' => 1,
            'weight' => 450,
            'colors' => ['Dusty Rose', 'Sage'],
            'sizes' => ['S', 'M', 'L', 'XL'],
            'size_surcharges' => ['XL' => 10000],
            'variant_label' => '2 warna × 4 ukuran',
            'quota' => 500,
            'sold' => 0,
            'status' => ProductStatus::Active,
        ];
    }
}
