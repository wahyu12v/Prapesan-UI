@props(['label', 'icon', 'note' => null, 'tone' => 'muted'])
<div {{ $attributes->class('card stat') }}>
    <div class="row between">
        <span class="stat__label">{{ $label }}</span>
        <span class="icon-box icon-box--sm"><x-icon :name="$icon" size="sm" /></span>
    </div>
    <span class="stat__value">{{ $slot }}</span>
    @if ($note)
        <span class="stat__note t-{{ $tone }}">{{ $note }}</span>
    @endif
</div>
