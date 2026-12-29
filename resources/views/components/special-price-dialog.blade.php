@props(['partners' => [], 'product' => null, 'levelPrice' => 189000])
<dialog class="modal" id="m-khusus" aria-labelledby="m-khusus-title">
    <div class="modal__head">
        <span class="icon-box icon-box--accent"><x-icon name="tag" /></span>
        <div class="stack gap-1">
            <h2 class="modal__title" id="m-khusus-title">Harga khusus mitra</h2>
            <p class="small muted">{{ $product ? "{$product} · berlaku" : 'Berlaku' }} di atas harga level</p>
        </div>
        <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
    </div>
    <div class="modal__body">
        <div class="field">
            <label class="label" for="khusus-mitra">Mitra</label>
            <select class="select" id="khusus-mitra">
                @foreach ($partners ?: ['Toko Zahwa · Distributor', 'Annisa Hijab · Agen', 'Nisa Collection · Reseller'] as $partner)
                    <option>{{ $partner }}</option>
                @endforeach
            </select>
        </div>
        <div class="card card--flat table-wrap">
            <table class="table table--compact">
                <thead>
                    <tr>
                        <th>Ukuran</th>
                        <th class="t-right">Harga level</th>
                        <th class="t-right">Harga khusus</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="semibold">Semua</td>
                        <td class="t-right num muted">{{ rp($levelPrice) }}</td>
                        <td class="t-right">
                            <div class="input-group" style="width:150px;margin-left:auto">
                                <span class="input-group__addon">Rp</span>
                                <input class="input num" style="height:34px" aria-label="Harga khusus" value="{{ angka($levelPrice) }}">
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="grid grid-2" style="gap:16px">
            <div class="field">
                <label class="label" for="khusus-mulai">Berlaku mulai</label>
                <input class="input" id="khusus-mulai" type="date" value="{{ App\Support\Clock::now()->toDateString() }}">
            </div>
            <div class="field">
                <label class="label" for="khusus-sampai">Sampai <span class="opt">(opsional)</span></label>
                <input class="input" id="khusus-sampai" type="date">
            </div>
        </div>
    </div>
    <div class="modal__foot">
        <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
        <button class="btn btn--primary" type="button" data-close data-toast='{"title":"Belum tersimpan","desc":"Harga khusus masih contoh tampilan","tone":"light"}'><span>Simpan harga khusus</span></button>
    </div>
</dialog>
