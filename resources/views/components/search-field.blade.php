@props(['placeholder'])
<label class="search" style="width:min(320px,100%)">
    <x-icon name="search" size="sm" />
    <input type="search" placeholder="{{ $placeholder }}" aria-label="{{ $placeholder }}" value="{{ request('q') }}" data-param="q">
</label>
