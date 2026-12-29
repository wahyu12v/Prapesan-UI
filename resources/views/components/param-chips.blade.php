@props(['param', 'options', 'clear' => ''])
<div class="chips chips--scroll" data-chip-group="single">
    @foreach (['' => 'Semua'] + array_combine($options, $options) as $value => $label)
        @php($active = (string) request($param) === (string) $value)
        <button @class(['chip', 'is-active' => $active]) type="button" aria-pressed="{{ $active ? 'true' : 'false' }}" data-param="{{ $param }}" data-value="{{ $value }}" @if ($clear) data-clear="{{ $clear }}" @endif>{{ $label }}</button>
    @endforeach
    {{ $slot }}
</div>
