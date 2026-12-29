<?php

namespace App\Enums;

enum OrderStatus: string
{
    case AwaitingDeposit = 'Menunggu DP';
    case ProofReview = 'Cek bukti';
    case DepositPaid = 'DP lunas';
    case Paid = 'Lunas';
    case Cancelled = 'Batal';

    public function tone(): string
    {
        return match ($this) {
            self::AwaitingDeposit => 'warning',
            self::ProofReview => 'info',
            self::DepositPaid, self::Paid => 'success',
            self::Cancelled => 'danger',
        };
    }

    /**
     * Status yang dihitung sebagai omzet dan masuk rekap produksi.
     *
     * @return list<self>
     */
    public static function confirmed(): array
    {
        return [self::DepositPaid, self::Paid];
    }

    /**
     * Status yang masih menunggu tindakan pemilik toko.
     *
     * @return list<self>
     */
    public static function pending(): array
    {
        return [self::AwaitingDeposit, self::ProofReview];
    }
}
