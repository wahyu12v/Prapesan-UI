<div class="grid grid-3" style="align-items:stretch">
    <article class="card plan">
        <div class="row between">
            <h3 class="h3">Mulai</h3>
        </div>
        <p class="small muted">UMKM yang baru mulai merapikan PO dari chat dan form.</p>
        <div class="stack gap-2">
            <span class="plan__price">Gratis</span>
            <span class="xs subtle">1% omzet, maks. Rp 99.000/bulan</span>
        </div>
        <a class="btn btn--secondary btn--block" href="{{ route('register') }}"><span>Mulai gratis</span></a>
        <ul class="feature-list">
            <li><x-icon name="check" size="sm" /><span>Katalog &amp; form pesanan</span></li>
            <li><x-icon name="check" size="sm" /><span>Rekap pesanan otomatis</span></li>
            <li><x-icon name="check" size="sm" /><span>Invoice digital</span></li>
            <li><x-icon name="check" size="sm" /><span>Hingga 3 level harga</span></li>
        </ul>
    </article>
    <article class="card plan plan--featured">
        <div class="row between">
            <h3 class="h3">Usaha</h3>
            <span class="badge badge--gold">Paling cocok untuk UMKM</span>
        </div>
        <p class="small muted">UMKM dengan PO rutin dan jaringan reseller.</p>
        <div class="stack gap-2">
            <span class="plan__price" data-price-monthly="Rp 249.000" data-price-yearly="Rp 2.490.000" aria-live="polite">Rp 249.000</span>
            <span class="xs semibold" data-yearly-only hidden>per tahun, hemat Rp 498.000</span>
            <span class="xs subtle">+ 0,3% omzet, maks. Rp 749.000/bulan</span>
        </div>
        <a class="btn btn--primary btn--block" href="{{ route('register') }}"><span>Coba gratis 14 hari</span></a>
        <ul class="feature-list">
            <li><x-icon name="check" size="sm" /><span>Semua fitur Mulai</span></li>
            <li><x-icon name="check" size="sm" /><span>Level harga tak terbatas</span></li>
            <li><x-icon name="check" size="sm" /><span>DP, cicilan, pelunasan otomatis</span></li>
            <li><x-icon name="check" size="sm" /><span>Rekap produksi per varian</span></li>
            <li><x-icon name="check" size="sm" /><span>Notifikasi WhatsApp</span></li>
            <li><x-icon name="check" size="sm" /><span>Pendampingan setup</span></li>
        </ul>
    </article>
    <article class="card plan">
        <div class="row between">
            <h3 class="h3">Jaringan</h3>
        </div>
        <p class="small muted">Agen &amp; distributor yang menjual ulang ke reseller.</p>
        <div class="stack gap-2">
            <span class="plan__price" data-price-monthly="Rp 149.000" data-price-yearly="Rp 1.490.000" aria-live="polite">Rp 149.000</span>
            <span class="xs semibold" data-yearly-only hidden>per tahun, hemat Rp 298.000</span>
            <span class="xs subtle">+ 1% omzet, maks. Rp 249.000/bulan</span>
        </div>
        <a class="btn btn--secondary btn--block" href="{{ route('register') }}"><span>Pilih Jaringan</span></a>
        <ul class="feature-list">
            <li><x-icon name="check" size="sm" /><span>Katalog &amp; harga untuk reseller kamu</span></li>
            <li><x-icon name="check" size="sm" /><span>Pesan ulang ke pemasok 1 klik</span></li>
            <li><x-icon name="check" size="sm" /><span>Laporan per reseller</span></li>
            <li><x-icon name="check" size="sm" /><span>Domain sendiri (add-on)</span></li>
        </ul>
    </article>
</div>
<div class="card card--dark on-dark mt-6" data-calc style="padding:28px 32px">
    <div class="row wrap gap-8">
        <div class="stack gap-4 grow" style="min-width:260px">
            <div class="row between wrap gap-2 semibold">
                <label for="calc-omzet">Hitung biaya · omzet PO per bulan</label>
                <span class="num" data-calc-omzet>Rp 50.000.000</span>
            </div>
            <input class="range" id="calc-omzet" type="range" min="5" max="250" step="5" aria-label="Omzet per bulan dalam juta rupiah" value="50">
            <div class="row between xs subtle"><span>Rp 5 jt</span><span>Rp 250 jt</span></div>
        </div>
        <div class="stack gap-1 lp-calc__out">
            <span class="xs subtle">Estimasi paket Usaha<span data-yearly-only hidden>, rata-rata bila bayar tahunan</span></span>
            <span class="h2 num" data-calc-fee>Rp 399.000 / bulan</span>
            <span class="xs muted" data-calc-pct></span>
        </div>
    </div>
</div>
