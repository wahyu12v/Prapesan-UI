@props(['cols'])
<tr class="demo-empty-row"><td colspan="{{ $cols }}" class="muted small t-center">{{ $slot->isEmpty() ? 'Tidak ada data yang cocok. Coba kata kunci atau filter lain.' : $slot }}</td></tr>
