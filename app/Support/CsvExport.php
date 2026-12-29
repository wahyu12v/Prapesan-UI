<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Builder;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CsvExport
{
    /**
     * CSV ber-BOM dengan pemisah titik koma supaya langsung rapi di Excel berbahasa Indonesia.
     * Nilai yang diawali tanda rumus diberi petik agar tidak dijalankan spreadsheet.
     *
     * @param  list<string>  $headings
     * @param  Builder<covariant \Illuminate\Database\Eloquent\Model>  $query
     * @param  callable(mixed): list<string|int>  $row
     */
    public static function download(string $name, array $headings, Builder $query, callable $row): StreamedResponse
    {
        return response()->streamDownload(function () use ($headings, $query, $row): void {
            $out = fopen('php://output', 'w');
            fwrite($out, "\u{FEFF}");
            fputcsv($out, $headings, ';', '"', '');

            foreach ($query->lazy(200) as $record) {
                $cells = array_map(
                    fn (string|int $value): string|int => is_string($value) && preg_match('/^[=+\-@\t\r]/', $value) ? "'{$value}" : $value,
                    $row($record),
                );
                fputcsv($out, $cells, ';', '"', '');
            }

            fclose($out);
        }, "{$name}-".Clock::now()->toDateString().'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
