@props(['paginator'])
@php
    $last = $paginator->lastPage();
    $current = $paginator->currentPage();
    $pages = $last <= 5 ? range(1, max(1, $last)) : array_values(array_unique([1, ...range(max(1, min($current - 1, $last - 3)), min($last, max($current + 1, 3))), $last]));
@endphp
<div class="row between wrap gap-3" style="padding:14px 16px;border-top:1px solid var(--border)">
    <span class="small muted">
        @if ($paginator->isEmpty())
            Tidak ada data
        @else
            Menampilkan {{ angka($paginator->firstItem()) }}–{{ angka($paginator->lastItem()) }} dari {{ angka($paginator->total()) }}
        @endif
    </span>
    @if ($last > 1)
        <nav class="pager" aria-label="Halaman">
            <a href="{{ $paginator->previousPageUrl() ?? $paginator->url(1) }}" aria-label="Sebelumnya" rel="prev"><x-icon name="chevL" size="sm" /></a>
            @foreach ($pages as $index => $page)
                @if ($index > 0 && $page - $pages[$index - 1] > 1)
                    <span>…</span>
                @endif
                <a href="{{ $paginator->url($page) }}" @class(['is-active' => $page === $current]) @if ($page === $current) aria-current="page" @endif>{{ $page }}</a>
            @endforeach
            <a href="{{ $paginator->nextPageUrl() ?? $paginator->url($last) }}" aria-label="Berikutnya" rel="next"><x-icon name="chevR" size="sm" /></a>
        </nav>
    @endif
</div>
