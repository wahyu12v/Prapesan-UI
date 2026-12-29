@props(['product' => null, 'quota' => 100])
<tr data-slug="{{ $product?->slug }}">
    <td>
        <div class="cell-user">
            <img class="thumb" @if ($product) src="{{ $product->imageUrl() }}" @endif alt="{{ $product?->name }}" loading="lazy" width="400" height="400">
            <div class="cell-user__meta">
                <span class="semibold">{{ $product?->name }}</span>
                <span class="xs subtle">{{ $product?->variant_label }}</span>
            </div>
        </div>
    </td>
    <td>
        <div class="input-group">
            <input class="input num" style="height:36px" inputmode="numeric" aria-label="Kuota {{ $product?->name }}" value="{{ $quota }}">
            <span class="input-group__addon">pcs</span>
        </div>
    </td>
    <td>
        <div class="chips">
            @foreach (['Agen', 'Reseller', 'Member'] as $level)
                <span class="chip is-active" style="height:30px;cursor:default">{{ $level }}</span>
            @endforeach
        </div>
    </td>
    <td><button data-act="remove" data-done="Produk dilepas dari sesi" class="icon-btn" style="width:34px;height:34px" type="button" aria-label="Hapus {{ $product?->name }}"><x-icon name="trash" size="sm" /></button></td>
</tr>
