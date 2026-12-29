<x-layouts.app title="Tim & akses" active="Pengaturan">
    <x-slot:heading>
        Pengaturan
    </x-slot>
    <x-slot:sub>
        Atur toko, metode bayar, dan tim kamu.
    </x-slot>

    <div class="layout-aside layout-aside--left">
        <x-settings-nav active="tim" />
        <div class="stack gap-6">
            <section class="card">
                <div class="card__head">
                    <div class="stack gap-1">
                        <h3 class="h4">Anggota tim</h3>
                        <span class="xs subtle">{{ $members->count() }} dari {{ $seats }} kursi paket Usaha terpakai</span>
                    </div>
                    @owner
                        <button data-act="team-invite" data-url="{{ route('app.team.store') }}" data-left="{{ $seats - $members->count() }}" class="btn btn--primary btn--sm" type="button"><x-icon name="plus" size="sm" /><span>Undang anggota</span></button>
                    @endowner
                </div>
                <div class="card__body" style="padding:12px 0 0">
                    <div class="table-wrap">
                        <table class="table">
                            <thead>
                                <tr><th>Nama</th><th>Peran</th><th>Terakhir aktif</th><th></th></tr>
                            </thead>
                            <tbody>
                                @foreach ($members as $member)
                                    <tr>
                                        <td><x-user-cell :name="$member->name" :sub="$member->invited_at ? 'Undangan terkirim' : $member->email" /></td>
                                        <td>
                                            @if ($member->role === App\Enums\Role::Owner || ! auth()->user()->role->canSeeRevenue())
                                                <span class="semibold">{{ $member->role->value }}</span>
                                            @else
                                                <div class="field" style="width:130px">
                                                    <select class="select" aria-label="Peran {{ $member->name }}" data-role-url="{{ route('app.team.update', $member) }}">
                                                        @foreach (['Admin', 'Gudang'] as $role)
                                                            <option @selected($member->role->value === $role)>{{ $role }}</option>
                                                        @endforeach
                                                    </select>
                                                </div>
                                            @endif
                                        </td>
                                        <td class="muted small">{{ $member->is(auth()->user()) ? 'Sekarang' : ($member->last_active_at ? 'Aktif belum lama ini' : '—') }}</td>
                                        <td>
                                            @if ($member->invited_at)
                                                <span class="badge badge--warning">Menunggu</span>
                                            @endif
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <section class="card">
                <div class="card__head">
                    <div class="stack gap-1">
                        <h3 class="h4">Hak akses per peran</h3>
                    </div>
                </div>
                <div class="card__body" style="padding:12px 0 0">
                    <div class="table-wrap">
                        <table class="table table--grid">
                            <thead>
                                <tr><th>Fitur</th><th>Owner</th><th>Admin</th><th>Gudang</th></tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Lihat omzet &amp; laporan</td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                </tr>
                                <tr>
                                    <td>Ubah produk &amp; harga</td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                </tr>
                                <tr>
                                    <td>Konfirmasi pembayaran</td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                </tr>
                                <tr>
                                    <td>Rekap produksi</td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                </tr>
                                <tr>
                                    <td>Kelola langganan</td>
                                    <td><span class="t-success" aria-label="Boleh"><x-icon name="check" size="sm" /></span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                    <td><span class="subtle" aria-label="Tidak">—</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    </div>
</x-layouts.app>
