<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Mode demo
    |--------------------------------------------------------------------------
    |
    | Menampilkan tombol "Masuk cepat" di halaman login dan mengizinkan portal
    | reseller dibuka sebagai mitra contoh. Matikan di server produksi.
    |
    */

    'demo' => (bool) env('PRAPESAN_DEMO', false),

    /*
    | Tanggal "hari ini" untuk data contoh. Kosongkan untuk memakai tanggal asli.
    */

    'demo_date' => env('PRAPESAN_DEMO_DATE'),

];
