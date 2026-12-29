<?php

namespace Database\Seeders;

use App\Enums\Role;
use App\Models\Level;
use App\Models\Store;
use App\Models\User;
use App\Support\Clock;
use Illuminate\Database\Seeder;

class StoreSeeder extends Seeder
{
    /** Kata sandi semua akun dummy. */
    public const PASSWORD = 'password';

    /**
     * Toko, level harga, dan tim. Sandi semua akun dummy ada di konstanta PASSWORD.
     */
    public function run(): void
    {
        Store::factory()->create();

        foreach ([['Distributor', 50000, 100], ['Agen', 40000, 30], ['Reseller', 24000, 6], ['Member', 0, 0]] as [$name, $discount, $minQty]) {
            Level::create(['name' => $name, 'discount' => $discount, 'min_qty' => $minQty]);
        }

        $now = Clock::now();
        $team = [
            ['Rina Aulia', 'rina@nurralabel.id', Role::Owner, $now, null],
            ['Sarah Nabila', 'sarah@nurralabel.id', Role::Admin, $now->copy()->subMinutes(10), null],
            ['Dimas Pratama', 'dimas@nurralabel.id', Role::Warehouse, null, $now],
        ];

        foreach ($team as [$name, $email, $role, $lastActive, $invited]) {
            User::create([
                'name' => $name, 'email' => $email, 'role' => $role, 'password' => self::PASSWORD,
                'last_active_at' => $lastActive, 'invited_at' => $invited,
            ]);
        }
    }
}
