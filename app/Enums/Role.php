<?php

namespace App\Enums;

enum Role: string
{
    case Owner = 'Owner';
    case Admin = 'Admin';
    case Warehouse = 'Gudang';
    case Reseller = 'Reseller';

    public function isStaff(): bool
    {
        return $this !== self::Reseller;
    }

    /** Hanya Owner yang boleh melihat omzet, laporan, dan langganan. */
    public function canSeeRevenue(): bool
    {
        return $this === self::Owner;
    }
}
