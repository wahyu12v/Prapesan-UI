@props(['value', 'tone' => ''])
<div {{ $attributes->class(['progress', "progress--{$tone}" => $tone]) }} role="progressbar" aria-valuenow="{{ round($value) }}" aria-valuemin="0" aria-valuemax="100">
    <div class="progress__bar" style="width:{{ round($value, 1) }}%"></div>
</div>
