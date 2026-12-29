<?php

namespace App\Enums;

enum PartnerStatus: string
{
    case Active = 'Aktif';
    case Pending = 'Menunggu';
    case Rejected = 'Ditolak';

    public function tone(): string
    {
        return match ($this) {
            self::Active => 'success',
            self::Pending => 'warning',
            self::Rejected => 'danger',
        };
    }
}
