<x-layouts.app title="Rekap produksi" active="Rekap produksi">
    <x-slot:heading>Rekap produksi</x-slot>
    <x-slot:sub>Dari pesanan dengan DP lunas · {{ $session?->name ?? 'belum ada sesi' }} · per {{ $now->translatedFormat('j M H.i') }}</x-slot>
    <x-slot:actions>
        <button class="btn btn--secondary" type="button" data-act="rekap-print"><x-icon name="file" size="sm" /><span>Ekspor PDF</span></button>
        <button class="btn btn--primary" type="button" data-act="export"><x-icon name="download" size="sm" /><span>Ekspor Excel</span></button>
    </x-slot>

    <div class="row wrap gap-3">
        <div class="field" style="width:260px;max-width:100%">
            <select class="select" aria-label="Sesi PO" data-go>
                @foreach ($sessions as $option)
                    <option value="{{ route('app.rekap', ['sesi' => $option->code]) }}" @selected($option->is($session))>Sesi: {{ $option->name }}</option>
                @endforeach
            </select>
        </div>
        <div class="chips chips--scroll" data-chip-group="single" style="max-width:100%">
            @foreach ($products as $option)
                @php($active = $option->is($product))
                <button @class(['chip', 'is-active' => $active]) type="button" aria-pressed="{{ $active ? 'true' : 'false' }}" data-param="produk" data-value="{{ $option->slug }}">{{ $option->name }}</button>
            @endforeach
        </div>
    </div>
    <div class="layout-aside" data-part="list">
        @if ($product)
            <section class="card">
                <div class="card__head">
                    <div class="stack gap-1"><h3 class="h4">{{ $product->name }} · ukuran × warna</h3></div>
                    <span class="h3 num">{{ angka($total) }} pcs</span>
                </div>
                <div class="card__body" style="padding:12px 0 0">
                    <div class="table-wrap">
                        <table class="table table--grid">
                            <thead>
                                <tr>
                                    <th>Warna</th>
                                    @foreach ($product->sizes as $size)
                                        <th>{{ $size }}</th>
                                    @endforeach
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach ($matrix as $color => $row)
                                    <tr>
                                        <td><span class="row gap-2"><i style="width:14px;height:14px;border-radius:4px;background:{{ App\Models\Product::SWATCHES[$color] ?? '#CBD5E3' }};border:1px solid var(--border)"></i>{{ $color }}</span></td>
                                        @foreach ($product->sizes as $size)
                                            <td class="num">{{ $row[$size] ?? 0 }}</td>
                                        @endforeach
                                        <td class="num strong">{{ array_sum($row) }}</td>
                                    </tr>
                                @endforeach
                                <tr style="background:var(--c-blue-50)">
                                    <td class="strong">Total</td>
                                    @foreach ($product->sizes as $size)
                                        <td class="num strong">{{ array_sum(array_column($matrix, $size)) }}</td>
                                    @endforeach
                                    <td class="num strong">{{ $total }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <div class="stack gap-6">
                <x-panel title="Kebutuhan bahan" sub="Estimasi dari ukuran pola" body-class="stack gap-3">
                    @foreach ($materials as $material => $amount)
                        <x-kv :label="$material">{{ $amount }}</x-kv>
                    @endforeach
                </x-panel>
                <x-panel title="Kirim ke konveksi" body-class="stack gap-3">
                    <p class="small muted">Kirim ringkasan rekap tanpa harga ke vendor produksi.</p>
                    <button class="btn btn--secondary btn--block" type="button" data-act="rekap-share"><x-icon name="chat" size="sm" /><span>Kirim via WhatsApp</span></button>
                </x-panel>
            </div>
        @else
            <section class="card empty"><p>Belum ada pesanan dengan DP lunas di sesi ini.</p></section>
        @endif
    </div>
</x-layouts.app>
