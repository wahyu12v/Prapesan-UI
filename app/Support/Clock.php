<?php

namespace App\Support;

use Illuminate\Support\Carbon;

class Clock
{
    /**
     * Waktu "sekarang" untuk data usaha. Pada mode demo tanggalnya dikunci supaya data contoh tidak basi;
     * jamnya tetap jam sungguhan.
     */
    public static function now(): Carbon
    {
        $date = config('prapesan.demo_date');

        return $date ? Carbon::parse($date)->setTimeFrom(now()) : now();
    }
}
