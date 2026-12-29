@props(['tone' => ''])
<span {{ $attributes->class(['badge', $tone ? "badge--{$tone}" : 'badge--plain']) }}>{{ $slot }}</span>
