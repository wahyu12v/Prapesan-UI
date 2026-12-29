<?php

namespace App\Enums;

enum OrderStage: string
{
    case Waiting = 'Menunggu';
    case Production = 'Produksi';
    case Shipped = 'Dikirim';
    case Completed = 'Selesai';

    public function step(): int
    {
        return match ($this) {
            self::Waiting => 0,
            self::Production => 1,
            self::Shipped => 2,
            self::Completed => 4,
        };
    }
}
