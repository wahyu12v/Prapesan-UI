<?php

use Illuminate\Support\Str;

if (! function_exists('rp')) {
    /** 2122000 → "Rp 2.122.000". */
    function rp(int|float|null $amount): string
    {
        return 'Rp '.number_format((float) $amount, 0, ',', '.');
    }
}

if (! function_exists('rp_short')) {
    /** 184200000 → "Rp 184,2 jt"; 742000 → "Rp 742 rb"; 1250000000 → "Rp 1,3 M". */
    function rp_short(int|float|null $amount): string
    {
        $amount = (float) $amount;
        $trim = fn (float $value): string => Str::replaceEnd(',0', '', number_format($value, 1, ',', '.'));

        return match (true) {
            $amount >= 1_000_000_000 => 'Rp '.$trim($amount / 1_000_000_000).' M',
            $amount >= 1_000_000 => 'Rp '.$trim($amount / 1_000_000).' jt',
            $amount >= 1_000 => 'Rp '.number_format($amount / 1_000, 0, ',', '.').' rb',
            default => 'Rp '.number_format($amount, 0, ',', '.'),
        };
    }
}

if (! function_exists('angka')) {
    /** 1000 → "1.000". */
    function angka(int|float|null $value): string
    {
        return number_format((float) $value, 0, ',', '.');
    }
}

if (! function_exists('initials')) {
    /** "Nisa Collection" → "NC". */
    function initials(string $name): string
    {
        return Str::of($name)->explode(' ')->filter()->take(2)->map(fn (string $word): string => Str::upper(Str::substr($word, 0, 1)))->implode('');
    }
}
