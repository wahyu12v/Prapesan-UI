@props(['name', 'sub', 'avatarClass' => ''])
<div class="cell-user">
    <span class="{{ trim("avatar {$avatarClass}") }}" aria-hidden="true">{{ initials($name) }}</span>
    <div class="cell-user__meta">
        <span class="semibold">{{ $name }}</span>
        <span class="xs subtle">{{ $sub }}</span>
    </div>
</div>
