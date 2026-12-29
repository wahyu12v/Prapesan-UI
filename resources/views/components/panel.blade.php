@props(['title', 'sub' => null, 'bodyClass' => '', 'bodyStyle' => null, 'flush' => false, 'action' => null, 'foot' => null])
<section {{ $attributes->class('card') }}>
    <div class="card__head">
        <div class="stack gap-1">
            <h3 class="h4">{{ $title }}</h3>
            @if ($sub)
                <span class="xs subtle">{{ $sub }}</span>
            @endif
        </div>
        {{ $action }}
    </div>
    <div class="{{ trim("card__body {$bodyClass}") }}" @if ($flush) style="padding:12px 0 0" @elseif ($bodyStyle) style="{{ $bodyStyle }}" @endif>
        {{ $slot }}
    </div>
    {{ $foot }}
</section>
