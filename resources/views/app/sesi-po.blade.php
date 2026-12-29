<x-layouts.app title="Sesi PO" active="Sesi PO">
    <x-slot:heading>Sesi PO</x-slot>
    <x-slot:sub>Atur jadwal buka-tutup, kuota, dan skema pembayaran setiap gelombang PO.</x-slot>
    <x-slot:actions>
        <a class="btn btn--primary" href="{{ route('app.sessions.create') }}"><x-icon name="plus" size="sm" /><span>Buat sesi PO</span></a>
    </x-slot>

    <div class="tabs" role="tablist" data-tabs>
        @foreach (['', ...array_column(App\Enums\PoSessionStatus::cases(), 'value')] as $status)
            @php($selected = (string) request('status') === $status)
            <button class="tab" role="tab" aria-controls="sesi-panel" aria-selected="{{ $selected ? 'true' : 'false' }}" @unless ($selected) tabindex="-1" @endunless data-param="status" data-value="{{ $status }}">
                {{ $status ?: 'Semua' }}
                <span class="count">{{ $status ? $counts[$status] ?? 0 : $counts->sum() }}</span>
            </button>
        @endforeach
    </div>
    <div class="grid grid-3" id="sesi-panel" role="tabpanel" data-part="list">
        @forelse ($sessions as $session)
            <a class="card card--pad stack gap-4 hover-lift" style="transition:box-shadow var(--t-base)" href="{{ route('app.sessions.show', $session) }}">
                <div class="row between">
                    <x-badge :tone="$session->status->tone()">{{ $session->status->value }}</x-badge>
                    <span class="xs subtle row gap-1"><x-icon name="calendar" size="sm" />{{ $session->period() }}</span>
                </div>
                <div>
                    <h2 class="h3">{{ $session->name }}</h2>
                    <p class="xs subtle mono">/po/{{ $session->code }}</p>
                </div>
                <div class="stack gap-2">
                    <x-progress :value="$session->percent" />
                    <div class="row between xs muted"><span class="num">{{ angka($session->booked) }} / {{ angka($session->quota) }} pcs</span><span class="num">{{ round($session->percent) }}%</span></div>
                </div>
                <hr class="divider">
                <div class="row between">
                    @owner
                        <div data-owner-only>
                            <div class="xs subtle">Omzet</div>
                            <div class="semibold num">{{ rp_short($session->revenue) }}</div>
                        </div>
                    @endowner
                    <div class="t-right">
                        <div class="xs subtle">Mitra</div>
                        <div class="semibold num">{{ $session->buyers }}</div>
                    </div>
                </div>
            </a>
        @empty
            <p class="muted small demo-empty">Belum ada sesi dengan status ini.</p>
        @endforelse
    </div>
</x-layouts.app>
