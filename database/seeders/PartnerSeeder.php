<?php

namespace Database\Seeders;

use App\Enums\PartnerStatus;
use App\Enums\Role;
use App\Models\Level;
use App\Models\Partner;
use App\Models\User;
use App\Support\Clock;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class PartnerSeeder extends Seeder
{
    private const TOTAL = 1000;

    private const CITIES = [
        ['Bandung', 'Jawa Barat', '40'], ['Medan', 'Sumatera Utara', '20'], ['Pekanbaru', 'Riau', '28'], ['Padang', 'Sumatera Barat', '25'],
        ['Makassar', 'Sulawesi Selatan', '90'], ['Solo', 'Jawa Tengah', '57'], ['Surabaya', 'Jawa Timur', '60'], ['Semarang', 'Jawa Tengah', '50'],
        ['Yogyakarta', 'DI Yogyakarta', '55'], ['Malang', 'Jawa Timur', '65'], ['Palembang', 'Sumatera Selatan', '30'], ['Bogor', 'Jawa Barat', '16'],
        ['Depok', 'Jawa Barat', '16'], ['Bekasi', 'Jawa Barat', '17'], ['Tangerang', 'Banten', '15'], ['Jakarta Selatan', 'DKI Jakarta', '12'],
        ['Banjarmasin', 'Kalimantan Selatan', '70'], ['Balikpapan', 'Kalimantan Timur', '76'], ['Pontianak', 'Kalimantan Barat', '78'], ['Banda Aceh', 'Aceh', '23'],
        ['Bandar Lampung', 'Lampung', '35'], ['Jambi', 'Jambi', '36'], ['Cirebon', 'Jawa Barat', '45'], ['Mataram', 'Nusa Tenggara Barat', '83'],
    ];

    private const PREFIXES = ['Butik', 'Rumah Gamis', 'Toko', 'Galeri', 'Griya Hijab', 'Lemari', 'Dunia Muslimah', 'Pondok Khimar', 'Sentra Gamis', 'Rumah Hijab'];

    private const SUFFIXES = ['Collection', 'Hijab', 'Store', 'Outfit', 'Shop', 'Label', 'Fashion', 'Boutique'];

    private const NAMES = [
        'Aisyah', 'Alya', 'Amira', 'Anisa', 'Azka', 'Azzahra', 'Bilqis', 'Citra', 'Dewi', 'Dina', 'Elma', 'Fadhila', 'Farah', 'Fatimah', 'Fitria', 'Ghina',
        'Hana', 'Hafsah', 'Husna', 'Indah', 'Intan', 'Jihan', 'Kamila', 'Khadijah', 'Khalisa', 'Kirana', 'Lestari', 'Lutfia', 'Maryam', 'Maulida', 'Mutiara',
        'Nabila', 'Nadia', 'Naila', 'Najwa', 'Nurul', 'Putri', 'Rahma', 'Raihana', 'Ratna', 'Rani', 'Salma', 'Salsabila', 'Safira', 'Sakinah', 'Shafa',
        'Siti', 'Syifa', 'Tasnim', 'Ulfa', 'Vina', 'Wulan', 'Yasmin', 'Yumna', 'Zahra', 'Zakiyah', 'Zaskia', 'Zulfa',
    ];

    private const LAST_NAMES = ['Rahmawati', 'Putri', 'Lestari', 'Hidayati', 'Permata', 'Anggraini', 'Maharani', 'Wulandari', 'Safitri', 'Ramadhani', 'Kusuma', 'Oktaviani'];

    private const STREETS = ['Sukajadi', 'Gatot Subroto', 'Tuanku Tambusai', 'Ahmad Yani', 'Diponegoro', 'Sudirman', 'Melati', 'Kenanga', 'Pahlawan', 'Veteran', 'Merdeka', 'Imam Bonjol'];

    /**
     * Mitra yang muncul di desain, lalu mitra acak sampai genap 1.000. Setiap mitra punya satu akun reseller.
     */
    public function run(): void
    {
        $levels = Level::query()->pluck('id', 'name');
        $now = Clock::now();
        $rows = [];

        foreach ($this->knownPartners() as [$name, $level, $owner, $phone, $address, $city, $status, $joined]) {
            [, $province, $postal] = collect(self::CITIES)->firstWhere(0, $city);
            $rows[$name] = $this->row($levels[$level], $name, $owner, $phone, $address, $city, $province, $postal, $status, $now->copy()->modify($joined));
        }

        while (count($rows) < self::TOTAL) {
            $first = $this->pick(self::NAMES);
            $name = mt_rand(0, 1) ? $this->pick(self::PREFIXES)." {$first}" : "{$first} ".$this->pick(self::SUFFIXES);

            if (isset($rows[$name])) {
                continue;
            }

            [$city, $province, $postal] = $this->pick(self::CITIES);
            $roll = mt_rand(1, 100);
            $level = match (true) {
                $roll <= 4 => 'Distributor',
                $roll <= 20 => 'Agen',
                $roll <= 80 => 'Reseller',
                default => 'Member',
            };
            $isPending = count($rows) % 90 === 0;
            $rows[$name] = $this->row(
                $levels[$isPending ? 'Agen' : $level], $name, "{$first} ".$this->pick(self::LAST_NAMES),
                sprintf('08%d %04d %04d', mt_rand(11, 59), mt_rand(0, 9999), mt_rand(0, 9999)),
                'Jl. '.$this->pick(self::STREETS).' No. '.mt_rand(1, 220), $city, $province, $postal,
                $isPending ? PartnerStatus::Pending : PartnerStatus::Active,
                $now->copy()->subDays($isPending ? mt_rand(0, 5) : (int) (mt_rand(1, 24) ** 2 * 1.2))->subMinutes(mt_rand(0, 600)),
            );
        }

        foreach (array_chunk(array_values($rows), 200) as $chunk) {
            Partner::insert($chunk);
        }

        $this->seedAccounts();
    }

    private function seedAccounts(): void
    {
        $password = Hash::make(StoreSeeder::PASSWORD);

        Partner::query()->select(['id', 'name', 'owner_name', 'phone', 'joined_at'])->chunkById(200, function ($partners) use ($password): void {
            User::insert($partners->map(fn (Partner $partner): array => [
                'name' => $partner->owner_name,
                'email' => Str::slug($partner->name, '.').'@mitra.test',
                'phone' => $partner->phone,
                'role' => Role::Reseller->value,
                'partner_id' => $partner->id,
                'password' => $password,
                'created_at' => $partner->joined_at,
                'updated_at' => $partner->joined_at,
            ])->all());
        });
    }

    /**
     * @return array<string, mixed>
     */
    private function row(int $levelId, string $name, string $owner, string $phone, string $address, string $city, string $province, string $postal, PartnerStatus $status, \DateTimeInterface $joined): array
    {
        return [
            'level_id' => $levelId, 'name' => $name, 'owner_name' => $owner, 'phone' => $phone, 'address' => $address, 'city' => $city, 'province' => $province,
            'postal_code' => $postal.sprintf('%03d', mt_rand(111, 999)), 'status' => $status->value,
            'note' => $name === 'Annisa Hijab' ? 'Biasanya bayar pelunasan via QRIS malam hari. Minta kirim pakai J&T.' : null,
            'joined_at' => $joined, 'created_at' => $joined, 'updated_at' => $joined,
        ];
    }

    /**
     * @return list<array{string, string, string, string, string, string, PartnerStatus, string}>
     */
    private function knownPartners(): array
    {
        $active = PartnerStatus::Active;

        return [
            ['Toko Zahwa', 'Distributor', 'Zahwa Amalia', '0813 2299 1100', 'Jl. Gatot Subroto No. 88', 'Medan', $active, '-9 months'],
            ['Annisa Hijab', 'Agen', 'Annisa Putri', '0812 7788 3321', 'Jl. Tuanku Tambusai No. 21', 'Pekanbaru', $active, '-7 months'],
            ['Nisa Collection', 'Reseller', 'Nisa Rahmawati', '0857 1234 9988', 'Jl. Sukajadi No. 14', 'Bandung', $active, '-6 months'],
            ['Butik Mawar', 'Reseller', 'Mawar Lestari', '0852 6611 2040', 'Jl. Diponegoro No. 7', 'Padang', $active, '-5 months'],
            ['Rumah Gamis Ummi', 'Agen', 'Ummi Kalsum', '0811 4400 9087', 'Jl. Veteran No. 32', 'Makassar', $active, '-8 months'],
            ['Hanifa Shop', 'Reseller', 'Hanifa Zahra', '0858 9023 7710', 'Jl. Ahmad Yani No. 119', 'Solo', $active, '-4 months'],
            ['Laila Store', 'Reseller', 'Laila Safitri', '0896 5512 6034', 'Jl. Kenanga No. 5', 'Surabaya', PartnerStatus::Pending, '-3 hours'],
            ['Fitri Outfit', 'Member', 'Fitri Handayani', '0877 3091 4418', 'Jl. Melati No. 61', 'Semarang', $active, '-2 months'],
        ];
    }

    /**
     * @template T
     *
     * @param  list<T>  $options
     * @return T
     */
    private function pick(array $options): mixed
    {
        return $options[mt_rand(0, count($options) - 1)];
    }
}
