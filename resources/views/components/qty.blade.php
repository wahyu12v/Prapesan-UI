@props(['label', 'value' => 0])
<div class="qty" data-qty>
    <button type="button" aria-label="Kurangi"><x-icon name="minus" size="sm" /></button>
    <input type="number" min="0" max="999" aria-label="{{ $label }}" value="{{ $value }}" {{ $attributes }}>
    <button type="button" aria-label="Tambah"><x-icon name="plus" size="sm" /></button>
</div>
