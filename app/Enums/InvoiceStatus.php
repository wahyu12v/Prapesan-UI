<?php

namespace App\Enums;

enum InvoiceStatus: string
{
    case Unpaid = 'Belum dibayar';
    case Overdue = 'Jatuh tempo';
    case ProofReview = 'Cek bukti';
    case Scheduled = 'Terjadwal';
    case Paid = 'Lunas';
    case Cancelled = 'Batal';

    public function tone(): string
    {
        return match ($this) {
            self::Unpaid => 'warning',
            self::Overdue, self::Cancelled => 'danger',
            self::ProofReview, self::Scheduled => 'info',
            self::Paid => 'success',
        };
    }

    /**
     * Tagihan yang masih harus dibayar mitra.
     *
     * @return list<self>
     */
    public static function open(): array
    {
        return [self::Unpaid, self::Overdue, self::ProofReview, self::Scheduled];
    }

    public function isOpen(): bool
    {
        return in_array($this, self::open(), true);
    }
}
