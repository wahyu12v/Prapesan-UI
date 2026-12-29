<?php

namespace App\Enums;

enum ProductStatus: string
{
    case Active = 'Aktif';
    case Draft = 'Draf';
    case Archived = 'Diarsipkan';

    public function tone(): string
    {
        return $this === self::Active ? 'success' : 'plain';
    }
}
