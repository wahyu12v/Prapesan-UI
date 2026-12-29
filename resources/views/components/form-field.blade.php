@props(['name', 'label', 'prefix' => null])
<div @class(['field', 'is-invalid' => $errors->has($name)])>
    <label class="label" for="i-{{ $name }}">{{ $label }}</label>
    @if ($prefix || $slot->isNotEmpty())
        <div class="input-group">
            @if ($prefix)
                <span class="input-group__addon">{{ $prefix }}</span>
            @endif
            <input id="i-{{ $name }}" name="{{ $name }}" @error($name) aria-invalid="true" aria-describedby="e-{{ $name }}" @enderror {{ $attributes->merge(['class' => 'input', 'type' => 'text', 'value' => $attributes->get('type') === 'password' ? null : old($name)]) }}>
            {{ $slot }}
        </div>
    @else
        <input id="i-{{ $name }}" name="{{ $name }}" @error($name) aria-invalid="true" aria-describedby="e-{{ $name }}" @enderror {{ $attributes->merge(['class' => 'input', 'type' => 'text', 'value' => old($name)]) }}>
    @endif
    @error($name)
        <span class="hint" id="e-{{ $name }}">{{ $message }}</span>
    @enderror
</div>
