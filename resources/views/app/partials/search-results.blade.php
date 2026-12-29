@foreach ($groups as $group => $items)
    @if ($items->isNotEmpty())
        <div class="cmdk__group">{{ $group }}</div>
        @foreach ($items as [$icon, $label, $sub, $href])
            <a class="cmdk__item" href="{{ $href }}"><x-icon :name="$icon" size="sm" /><span class="grow">{{ $label }}</span><span class="xs subtle">{{ $sub }}</span></a>
        @endforeach
    @endif
@endforeach
