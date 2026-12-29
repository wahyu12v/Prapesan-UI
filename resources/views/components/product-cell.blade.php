@props(['product', 'sub' => null, 'href' => null])
<div class="cell-user">
    <img class="thumb" src="{{ $product->imageUrl() }}" alt="{{ $product->name }}" loading="lazy" width="400" height="400">
    <div class="cell-user__meta">
        @if ($href)
            <a class="semibold" href="{{ $href }}">{{ $product->name }}</a>
        @else
            <span class="semibold">{{ $product->name }}</span>
        @endif
        @if ($sub)
            <span class="xs subtle">{{ $sub }}</span>
        @endif
    </div>
</div>
