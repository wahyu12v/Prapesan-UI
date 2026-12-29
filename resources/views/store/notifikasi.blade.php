<x-layouts.store title="Notifikasi" active="Akun" :back="route('toko.account')" narrow>
    <x-slot:heading>Notifikasi</x-slot>

    <section class="card">
        @if ($items->isEmpty())
            <div class="empty"><p>Belum ada notifikasi.</p></div>
        @endif
        <div class="stack">
            @foreach ($items as $item)
                <a class="row start gap-3" href="{{ $item['href'] }}" style="padding:16px 18px{{ $loop->first ? '' : ';border-top:1px solid var(--border)' }}{{ $loop->index < 2 ? ';background:var(--c-blue-50)' : '' }}">
                    <span @class(['icon-box', "icon-box--{$item['tone']}" => $item['tone'], 'icon-box--sm icon-box--round'])><x-icon :name="$item['icon']" size="sm" /></span>
                    <div class="grow">
                        <div class="row between gap-2"><span class="small semibold">{{ $item['title'] }}</span><span class="xs subtle">{{ $item['at']?->translatedFormat($item['at']->isSameDay($now) ? 'H.i' : 'j M') }}</span></div>
                        <p class="xs muted">{{ $item['text'] }}</p>
                    </div>
                </a>
            @endforeach
        </div>
    </section>
</x-layouts.store>
