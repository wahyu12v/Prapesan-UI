<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Isi database dengan data dummy: 1.000 produk, 1.000 mitra + akunnya, 1.000 pesanan, dan tagihannya.
     * Hasilnya selalu sama karena angka acaknya memakai benih tetap.
     */
    public function run(): void
    {
        mt_srand(2027);

        $this->call([
            StoreSeeder::class,
            PartnerSeeder::class,
            ProductSeeder::class,
            OrderSeeder::class,
        ]);
    }
}
