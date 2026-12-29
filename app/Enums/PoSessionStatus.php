<?php

namespace App\Enums;

enum PoSessionStatus: string
{
    case Open = 'Dibuka';
    case Scheduled = 'Dijadwalkan';
    case Draft = 'Draf';
    case Closed = 'Ditutup';

    public function tone(): string
    {
        return match ($this) {
            self::Open => 'success',
            self::Scheduled => 'info',
            self::Draft, self::Closed => '',
        };
    }
}
