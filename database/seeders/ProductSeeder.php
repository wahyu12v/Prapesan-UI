<?php

namespace Database\Seeders;

use App\Enums\ProductStatus;
use App\Models\Product;
use App\Support\Clock;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    private const TOTAL = 1000;

    private const MODELS = [
        'Alana', 'Adiba', 'Almira', 'Aruna', 'Asma', 'Aulia', 'Azalea', 'Batrisyia', 'Calya', 'Danisha', 'Elvira', 'Fathiya', 'Freya', 'Hafiza', 'Hanin',
        'Humaira', 'Inara', 'Jannah', 'Kalila', 'Kanaya', 'Khaira', 'Layla', 'Madina', 'Medina', 'Mahira', 'Naura', 'Nayra', 'Qonita', 'Raya', 'Ruqayya',
        'Sabrina', 'Safiya', 'Shanum', 'Syahira', 'Syakila', 'Talita', 'Umaira', 'Yasna', 'Zafira', 'Zhafira',
    ];

    /** Kategori: [gambar, bahan/seri, harga terendah, harga tertinggi, berat, faktor potongan, bobot kemunculan]. */
    private const CATEGORIES = [
        'Gamis' => [['gamis-alesha', 'gamis-kaila', 'gamis-raya'], ['Ceruty', 'Linen', 'Katun Rayon', 'Crinkle', 'Toyobo', 'Silk', 'Jacquard', 'Babydoll'], 189, 389, 480, 1.0, 34],
        'Khimar' => [['khimar-nadia', 'khimar-aisyah'], ['Jersey', 'Ceruty', 'Pet Antem', 'French', 'Bergo', 'Instan', 'Jumbo'], 79, 169, 230, 0.583, 22],
        'Hijab' => [['pashmina-voal'], ['Voal', 'Pashmina', 'Bella Square', 'Plisket', 'Paris', 'Satin', 'Ceruty'], 35, 89, 110, 0.25, 18],
        'Set' => [['set-zahwa'], ['Tunik', 'Rok', 'Celana', 'Couple', 'Rajut', 'Linen'], 249, 449, 720, 1.25, 12],
        'Hampers' => [['hampers-nastar', 'kopi-lereng', 'sambal-roa', 'tas-anyaman'], ['Nastar', 'Kastengel', 'Kurma', 'Mukena', 'Lebaran', 'Kopi'], 149, 399, 900, 1.042, 8],
        'Skincare' => [['serum-glow'], ['Serum', 'Toner', 'Sunscreen', 'Moisturizer', 'Facial Wash'], 59, 159, 120, 0.708, 6],
    ];

    /**
     * Delapan produk dari desain, lalu produk acak sampai genap 1.000.
     */
    public function run(): void
    {
        $rows = [];

        foreach ($this->knownProducts() as $product) {
            $rows[$product['name']] = $this->row($product);
        }

        while (count($rows) < self::TOTAL) {
            $product = $this->randomProduct();

            if (! isset($rows[$product['name']])) {
                $rows[$product['name']] = $this->row($product);
            }
        }

        foreach (array_chunk(array_values($rows), 100) as $chunk) {
            Product::insert($chunk);
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function randomProduct(): array
    {
        $category = $this->weightedCategory();
        [$images, $series, $min, $max, $weight, $factor] = self::CATEGORIES[$category];
        $kind = $series[mt_rand(0, count($series) - 1)];
        $model = self::MODELS[mt_rand(0, count(self::MODELS) - 1)];
        $isClothing = in_array($category, ['Gamis', 'Set'], true);
        $colors = in_array($category, ['Hampers', 'Skincare'], true) ? [] : array_slice($this->shuffled(array_keys(Product::SWATCHES)), 0, mt_rand(3, 8));
        $sizes = match (true) {
            $category === 'Hampers' => array_slice(['Paket Kecil', 'Paket Sedang', 'Paket Besar'], 0, mt_rand(1, 3)),
            $category === 'Skincare' => ['20 ml', '50 ml'],
            $isClothing => mt_rand(0, 1) ? ['S', 'M', 'L', 'XL'] : ['S', 'M', 'L'],
            default => ['All size'],
        };
        $roll = mt_rand(1, 100);

        return [
            'name' => $category === 'Skincare' ? "{$kind} {$model}" : "{$category} {$model} {$kind}",
            'category' => $category,
            'image' => $images[mt_rand(0, count($images) - 1)],
            'price' => mt_rand($min, $max) * 1000,
            'discount_factor' => $factor,
            'weight' => $weight + mt_rand(-4, 6) * 10,
            'colors' => $colors,
            'sizes' => $sizes,
            'quota' => mt_rand(2, 12) * 50,
            'status' => match (true) {
                $roll <= 88 => ProductStatus::Active,
                $roll <= 94 => ProductStatus::Draft,
                default => ProductStatus::Archived,
            },
        ];
    }

    /**
     * @param  array<string, mixed>  $product
     * @return array<string, mixed>
     */
    private function row(array $product): array
    {
        $created = Clock::now()->subDays(mt_rand(5, 300));

        return [
            'slug' => Str::slug($product['name']),
            'name' => $product['name'],
            'category' => $product['category'],
            'image' => $product['image'],
            'description' => $product['description'] ?? $this->description($product['category']),
            'price' => $product['price'],
            'discount_factor' => $product['discount_factor'],
            'weight' => $product['weight'],
            'colors' => json_encode($product['colors']),
            'sizes' => json_encode($product['sizes']),
            'size_surcharges' => json_encode((object) $this->surcharges($product['sizes'])),
            'variant_label' => $product['variant_label'] ?? $this->variantLabel($product['colors'], $product['sizes']),
            'quota' => $product['quota'],
            'status' => ($product['status'] ?? ProductStatus::Active)->value,
            'created_at' => $created,
            'updated_at' => $created,
        ];
    }

    /**
     * @param  list<string>  $sizes
     * @return array<string, int>
     */
    private function surcharges(array $sizes): array
    {
        return array_intersect_key(['XL' => 10000, 'Paket Sedang' => 45000, 'Paket Besar' => 110000, '50 ml' => 48000], array_flip($sizes));
    }

    /**
     * @param  list<string>  $colors
     * @param  list<string>  $sizes
     */
    private function variantLabel(array $colors, array $sizes): string
    {
        return match (true) {
            $colors === [] && str_starts_with($sizes[0], 'Paket') => count($sizes).' paket',
            $colors === [] => count($sizes).' varian',
            count($sizes) === 1 => count($colors).' warna',
            default => count($colors).' warna × '.count($sizes).' ukuran',
        };
    }

    private function description(string $category): string
    {
        return match ($category) {
            'Gamis' => 'Bahan adem dan jatuh, busui-friendly, saku kanan-kiri, karet di pergelangan.',
            'Khimar' => 'Menutup dada, bahan tidak menerawang, pet lembut tanpa jarum.',
            'Hijab' => 'Ringan, tegak di dahi, tepi rapi, mudah dibentuk.',
            'Set' => 'Atasan dan bawahan senada, nyaman untuk harian maupun acara.',
            'Hampers' => 'Dikemas dengan kotak premium, pita, dan kartu ucapan.',
            default => 'Sudah BPOM dan halal, aman untuk pemakaian harian.',
        };
    }

    private function weightedCategory(): string
    {
        $roll = mt_rand(1, 100);

        foreach (self::CATEGORIES as $name => $definition) {
            $roll -= $definition[6];

            if ($roll <= 0) {
                return $name;
            }
        }

        return 'Gamis';
    }

    /**
     * @param  list<string>  $values
     * @return list<string>
     */
    private function shuffled(array $values): array
    {
        shuffle($values);

        return $values;
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function knownProducts(): array
    {
        $rose = ['Dusty Rose', 'Sage', 'Navy', 'Mocca', 'Broken White'];
        $all = array_keys(Product::SWATCHES);
        $sml = ['S', 'M', 'L', 'XL'];

        return [
            ['name' => 'Gamis Alesha', 'category' => 'Gamis', 'image' => 'gamis-alesha', 'price' => 239000, 'discount_factor' => 1, 'weight' => 450, 'colors' => $rose, 'sizes' => $sml, 'quota' => 600, 'description' => 'Katun rayon premium, busui-friendly, saku kanan-kiri, karet di pergelangan.'],
            ['name' => "Khimar Syar'i Nadia", 'category' => 'Khimar', 'image' => 'khimar-nadia', 'price' => 119000, 'discount_factor' => 0.583, 'weight' => 240, 'colors' => ['Hitam', 'Navy', 'Mocca', 'Sage'], 'sizes' => ['All size'], 'quota' => 250],
            ['name' => 'Set Zahwa', 'category' => 'Set', 'image' => 'set-zahwa', 'price' => 349000, 'discount_factor' => 1.25, 'weight' => 720, 'colors' => ['Sage', 'Navy', 'Dusty Rose'], 'sizes' => ['S', 'M', 'L'], 'quota' => 150],
            ['name' => 'Pashmina Voal', 'category' => 'Hijab', 'image' => 'pashmina-voal', 'price' => 45000, 'discount_factor' => 0.25, 'weight' => 110, 'colors' => array_slice($all, 0, 12), 'sizes' => ['All size'], 'quota' => 400],
            ['name' => 'Hampers Nastar Premium', 'category' => 'Hampers', 'image' => 'hampers-nastar', 'price' => 210000, 'discount_factor' => 1.042, 'weight' => 900, 'colors' => [], 'sizes' => ['Toples 500 g', 'Toples 750 g', 'Toples 1 kg'], 'quota' => 200, 'variant_label' => '3 paket'],
            ['name' => 'Serum Glow 20 ml', 'category' => 'Skincare', 'image' => 'serum-glow', 'price' => 89000, 'discount_factor' => 0.708, 'weight' => 120, 'colors' => [], 'sizes' => ['20 ml'], 'quota' => 500],
            ['name' => 'Gamis Kaila Linen', 'category' => 'Gamis', 'image' => 'gamis-kaila', 'price' => 259000, 'discount_factor' => 1.25, 'weight' => 470, 'colors' => array_slice($rose, 0, 4), 'sizes' => $sml, 'quota' => 200],
            ['name' => 'Khimar Aisyah Jersey', 'category' => 'Khimar', 'image' => 'khimar-aisyah', 'price' => 99000, 'discount_factor' => 0.583, 'weight' => 230, 'colors' => ['Hitam', 'Navy', 'Mocca', 'Sage', 'Lilac', 'Olive'], 'sizes' => ['All size'], 'quota' => 300],
        ];
    }
}
