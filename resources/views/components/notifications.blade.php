@props(['items'])
@php($unread = collect($items)->where('unread', true)->count())
<details class="dropdown">
    <summary class="icon-btn" aria-label="Notifikasi, {{ $unread }} belum dibaca">
        <x-icon name="bell" />
        @if ($unread)
            <span class="icon-btn__dot"></span>
        @endif
    </summary>
    <div class="dropdown__menu dropdown__menu--wide">
        <div class="row between" style="padding:14px 16px">
            <span class="h4">Notifikasi</span>
            <a class="xs semibold" href="#" data-act="notif-read">Tandai semua dibaca</a>
        </div>
        @foreach ($items as $item)
            <a href="{{ $item['href'] }}" @class(['notif', 'is-unread' => $item['unread']])>
                <span @class(['icon-box', "icon-box--{$item['tone']}" => $item['tone'], 'icon-box--sm icon-box--round'])><x-icon :name="$item['icon']" size="sm" /></span>
                <div class="grow">
                    <div class="small semibold">{{ $item['title'] }}</div>
                    <div class="xs subtle">{{ $item['sub'] }}</div>
                </div>
                <div class="stack end gap-2">
                    <span class="xs subtle">{{ $item['time'] }}</span>
                    @if ($item['unread'])
                        <span class="notif__dot"></span>
                    @endif
                </div>
            </a>
        @endforeach
        <a class="row center small semibold" style="padding:12px;border-top:1px solid var(--border)" href="#" data-act="notif-all">Lihat semua notifikasi</a>
    </div>
</details>
