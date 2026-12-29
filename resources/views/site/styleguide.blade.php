<x-layouts.base title="Styleguide">
    <header class="site-header">
        <div class="container site-header__inner">
            <x-logo />
            <nav class="site-nav" aria-label="Dokumentasi">
                <a href="{{ route('styleguide') }}">Styleguide</a>
                <a href="{{ route('sitemap') }}">Semua halaman</a>
                <a href="{{ route('home') }}">Website</a>
            </nav>
        </div>
    </header>
    <main class="container" style="padding-bottom:80px">
        <div class="section-head section-head--left" style="padding-top:48px;margin-bottom:8px">
            <span class="eyebrow">Design system</span>
            <h1 class="display">Styleguide Prapesan</h1>
            <p class="lead">Semua token dan komponen yang dipakai di website, dashboard, dan portal reseller. Kelas CSS di sini adalah kontrak yang dipakai saat porting ke Next.js atau Laravel.</p>
            <div class="chips">
                <a class="chip" href="#warna">Warna</a>
                <a class="chip" href="#tipografi">Tipografi</a>
                <a class="chip" href="#tombol">Tombol</a>
                <a class="chip" href="#badge">Badge</a>
                <a class="chip" href="#form">Form</a>
                <a class="chip" href="#kartu">Kartu</a>
                <a class="chip" href="#data">Data</a>
                <a class="chip" href="#navigasi">Navigasi</a>
                <a class="chip" href="#overlay">Overlay</a>
                <a class="chip" href="#status">Status</a>
                <a class="chip" href="#ikon">Ikon</a>
            </div>
        </div>
        <section class="doc-section" id="warna">
            <div>
                <h2 class="h2">Warna</h2>
                <p class="small muted mt-1">Palet dari selesaiin.web.id, dipakai dengan gaya Prapesan sendiri. Variabel ada di <code class="code-tag">assets/css/tokens.css</code>.</p>
            </div>
            <div class="grid grid-4 keep-2" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">
                <div class="swatch-tile">
                    <div style="background:#24384D"></div>
                    <div><b>#24384D</b><br><code class="code-tag">--c-ink</code><br><span class="subtle">Tinta · judul dan teks utama</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#31475E"></div>
                    <div><b>#31475E</b><br><code class="code-tag">--c-ink-2</code><br><span class="subtle">Tinta sekunder</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#182838"></div>
                    <div><b>#182838</b><br><code class="code-tag">--c-ink-3</code><br><span class="subtle">Gradasi gelap</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#F3F5F9"></div>
                    <div><b>#F3F5F9</b><br><code class="code-tag">--c-mist</code><br><span class="subtle">Latar halaman</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#F8FAFD"></div>
                    <div><b>#F8FAFD</b><br><code class="code-tag">--c-snow</code><br><span class="subtle">Permukaan alternatif</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#CFE0FF"></div>
                    <div><b>#CFE0FF</b><br><code class="code-tag">--c-blue-200</code><br><span class="subtle">Aksen · sorotan</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#EAF1FF"></div>
                    <div><b>#EAF1FF</b><br><code class="code-tag">--c-blue-50</code><br><span class="subtle">Latar sorotan</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#4C8DFF"></div>
                    <div><b>#4C8DFF</b><br><code class="code-tag">--c-blue-400</code><br><span class="subtle">Aksen kuat · progres</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#1F5EFF"></div>
                    <div><b>#1F5EFF</b><br><code class="code-tag">--c-blue-600</code><br><span class="subtle">Primary · tombol, tautan, aktif</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#157A47"></div>
                    <div><b>#157A47</b><br><code class="code-tag">--success</code><br><span class="subtle">Lunas, aktif</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#B45309"></div>
                    <div><b>#B45309</b><br><code class="code-tag">--warning</code><br><span class="subtle">Menunggu, jatuh tempo</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#B42318"></div>
                    <div><b>#B42318</b><br><code class="code-tag">--danger</code><br><span class="subtle">Batal, hapus</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#1D55D6"></div>
                    <div><b>#1D55D6</b><br><code class="code-tag">--info</code><br><span class="subtle">Perlu dicek</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#E3E9F2"></div>
                    <div><b>#E3E9F2</b><br><code class="code-tag">--border</code><br><span class="subtle">Garis</span></div>
                </div>
                <div class="swatch-tile">
                    <div style="background:#566779"></div>
                    <div><b>#566779</b><br><code class="code-tag">--text-muted</code><br><span class="subtle">Teks sekunder</span></div>
                </div>
            </div>
        </section>
        <section class="doc-section" id="tipografi">
            <div>
                <h2 class="h2">Tipografi</h2>
                <p class="small muted mt-1">Judul dan teks: Geist. Angka memakai tabular-nums.</p>
            </div>
            <div class="stack gap-4">
                <span class="display">Display · Jualan PO jadi rapi</span>
                <h1 class="h1">H1 · Rekap produksi</h1>
                <h2 class="h2">H2 · PO Lebaran Batch 2</h2>
                <h3 class="h3">H3 · Ringkasan pesanan</h3>
                <h4 class="h4">H4 · Item pesanan</h4>
                <p class="lead">Lead · Ganti chat WhatsApp dan spreadsheet dengan satu sistem.</p>
                <p>Body · Harga otomatis untuk agen dan reseller. <span class="mark">Kata yang disorot</span> memakai <code class="code-tag">.mark</code>.</p>
                <p class="small muted">Small muted · keterangan sekunder</p>
                <span class="eyebrow">Eyebrow</span>
            </div>
        </section>
        <section class="doc-section" id="tombol">
            <div>
                <h2 class="h2">Tombol</h2>
                <p class="small muted mt-1"><code class="code-tag">.btn</code> + varian <code class="code-tag">--primary</code> <code class="code-tag">--secondary</code> <code class="code-tag">--accent</code> <code class="code-tag">--ghost</code> <code class="code-tag">--danger</code>, ukuran <code class="code-tag">--sm</code> <code class="code-tag">--lg</code>.</p>
            </div>
            <div class="row wrap gap-3">
                <button class="btn btn--primary" type="button"><span>Primary</span></button>
                <button class="btn btn--secondary" type="button"><span>Secondary</span></button>
                <button class="btn btn--accent" type="button"><span>Accent</span></button>
                <button class="btn btn--ghost" type="button"><span>Ghost</span></button>
                <button class="btn btn--danger" type="button"><span>Danger</span></button>
                <button class="btn btn--primary" type="button"><x-icon name="plus" size="sm" /><span>Dengan ikon</span></button>
                <button class="btn btn--secondary" type="button"><span>Ikon kanan</span><x-icon name="arrowR" size="sm" /></button>
            </div>
            <div class="row wrap gap-3">
                <button class="btn btn--primary btn--sm" type="button"><span>Kecil</span></button>
                <button class="btn btn--primary btn--lg" type="button"><span>Besar</span></button>
                <button class="btn btn--primary" type="button" data-loading="Tersimpan"><span>Klik: loading → sukses</span></button>
                <button class="btn btn--primary" type="button" disabled><span>Nonaktif</span></button>
                <button class="btn btn--secondary btn--icon" type="button" aria-label="Pengaturan"><x-icon name="settings" size="sm" /></button>
            </div>
        </section>
        <section class="doc-section" id="badge">
            <div>
                <h2 class="h2">Badge &amp; chip</h2>
                <p class="small muted mt-1">Status pesanan dipetakan di <code class="code-tag">STATUS</code> pada <code class="code-tag">_src/lib.mjs</code>.</p>
            </div>
            <div class="row wrap gap-2">
                <span class="badge badge--success">DP lunas</span>
                <span class="badge badge--success">Lunas</span>
                <span class="badge badge--success">Selesai</span>
                <span class="badge badge--info">Dikirim</span>
                <span class="badge badge--warning">Menunggu DP</span>
                <span class="badge badge--warning">Belum dibayar</span>
                <span class="badge badge--info">Cek bukti</span>
                <span class="badge badge--danger">Jatuh tempo</span>
                <span class="badge badge--danger">Kedaluwarsa</span>
                <span class="badge badge--danger">Dibatalkan</span>
                <span class="badge badge--success">Dibuka</span>
                <span class="badge badge--info">Dijadwalkan</span>
                <span class="badge">Ditutup</span>
                <span class="badge">Draf</span>
                <span class="badge badge--success">Aktif</span>
                <span class="badge badge--warning">Menunggu</span>
                <span class="badge badge--info">Terjadwal</span>
                <span class="badge badge--primary">Produksi</span>
            </div>
            <div class="row wrap gap-2">
                <span class="badge">Default</span>
                <span class="badge badge--gold">Gold</span>
                <span class="badge badge--primary badge--plain">Primary</span>
                <span class="badge badge--success">Success</span>
                <span class="badge badge--warning">Warning</span>
                <span class="badge badge--danger">Danger</span>
            </div>
            <div class="chips" data-chip-group="single">
                <button class="chip is-active" type="button" aria-pressed="true">Semua</button>
                <button class="chip" type="button" aria-pressed="false">Gamis</button>
                <button class="chip" type="button" aria-pressed="false">Khimar</button>
                <button class="chip" type="button" aria-pressed="false">Hijab</button>
            </div>
        </section>
        <section class="doc-section" id="form">
            <div>
                <h2 class="h2">Form</h2>
                <p class="small muted mt-1">Label selalu terlihat, hint di bawah, status valid/error di dekat field.</p>
            </div>
            <div class="grid grid-3">
                <div class="field">
                    <label class="label" for="f-btc176">Teks</label>
                    <input class="input" id="f-btc176" type="text" placeholder="Nama usaha" name="f-btc176">
                </div>
                <div class="field">
                    <label class="label" for="f-p0bdq0">Dengan prefix</label>
                    <div class="input-group">
                        <span class="input-group__addon">+62</span>
                        <input class="input" id="f-p0bdq0" type="text" placeholder="812 3456 7890" name="f-p0bdq0">
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="f-5kgudq">Dengan suffix</label>
                    <div class="input-group">
                        <input class="input" id="f-5kgudq" type="text" name="f-5kgudq" value="nurralabel">
                        <span class="input-group__addon">.prapesan.id</span>
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="f-m15ikz">Kata sandi</label>
                    <div class="input-group">
                        <input class="input" id="f-m15ikz" type="password" name="f-m15ikz" value="rahasia123">
                        <button class="input-group__addon input-group__addon--plain" type="button" data-password-toggle aria-label="Tampilkan sandi">
                            <x-icon name="eye" size="sm" />
                        </button>
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="f-5yuzzc">Pilihan</label>
                    <select class="select" id="f-5yuzzc" name="f-5yuzzc">
                        <option>Pekanbaru</option>
                        <option>Bandung</option>
                        <option>Medan</option>
                    </select>
                </div>
                <div class="field">
                    <label class="label" for="f-lycipg">Opsional <span class="opt">(opsional)</span></label>
                    <input class="input" id="f-lycipg" type="text" placeholder="@instagram" name="f-lycipg">
                </div>
                <div class="field is-valid">
                    <label class="label" for="f-bmapm6">Valid</label>
                    <input class="input" id="f-bmapm6" type="text" name="f-bmapm6" value="nurralabel">
                    <span class="hint">✓ Tersedia</span>
                </div>
                <div class="field is-error">
                    <label class="label" for="f-cg7ivk">Error</label>
                    <input class="input" id="f-cg7ivk" type="text" name="f-cg7ivk" value="nurra">
                    <span class="hint">Sudah dipakai toko lain</span>
                </div>
                <div class="field">
                    <label class="label" for="f-y4tq04">Catatan</label>
                    <textarea class="textarea" id="f-y4tq04" name="f-y4tq04" placeholder="Tulis catatan…"></textarea>
                </div>
            </div>
            <div class="row wrap gap-6">
                <label class="check"><input type="checkbox" checked><span>Checkbox</span></label>
                <label class="radio"><input type="radio" name="rg" checked><span>Radio A</span></label>
                <label class="radio"><input type="radio" name="rg"><span>Radio B</span></label>
                <label class="switch"><input type="checkbox" role="switch" checked><span>Switch</span></label>
                <div class="qty" data-qty>
                    <button type="button" aria-label="Kurangi"><x-icon name="minus" size="sm" /></button>
                    <input type="number" min="0" max="999" aria-label="Jumlah" value="6">
                    <button type="button" aria-label="Tambah"><x-icon name="plus" size="sm" /></button>
                </div>
            </div>
            <div class="grid grid-2">
                <label class="option-card" style="position:relative">
                    <input type="radio" name="oc" checked>
                    <span class="semibold">Option card</span>
                    <span class="xs muted">Dipilih dengan :has(input:checked)</span>
                </label>
                <label class="dropzone">
                    <x-icon name="upload" size="lg" />
                    <span class="small semibold">Dropzone</span>
                    <input class="sr-only" type="file">
                </label>
            </div>
            <div class="otp" data-otp style="max-width:340px">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 1">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 2">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 3">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 4">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 5">
                <input inputmode="numeric" maxlength="1" aria-label="Digit 6">
            </div>
        </section>
        <section class="doc-section" id="kartu">
            <div>
                <h2 class="h2">Kartu &amp; statistik</h2>
            </div>
            <div class="grid grid-4 keep-2">
                <div class="card stat">
                    <div class="row between">
                        <span class="stat__label">Omzet</span>
                        <span class="icon-box icon-box--sm"><x-icon name="chart" size="sm" /></span>
                    </div>
                    <span class="stat__value">Rp 184,2 jt</span>
                    <span class="stat__note t-success">↗ 18%</span>
                </div>
                <div class="card stat">
                    <div class="row between">
                        <span class="stat__label">Jatuh tempo</span>
                        <span class="icon-box icon-box--sm"><x-icon name="clock" size="sm" /></span>
                    </div>
                    <span class="stat__value">23</span>
                    <span class="stat__note t-warning">Rp 41,8 jt</span>
                </div>
                <div class="card card--pad stack gap-2">
                    <span class="icon-box icon-box--accent"><x-icon name="package" /></span>
                    <span class="semibold">Card pad</span>
                </div>
                <div class="card card--dark card--pad stack gap-2">
                    <span class="icon-box icon-box--accent"><x-icon name="sparkle" /></span>
                    <span class="semibold">Card dark</span>
                </div>
            </div>
            <div class="grid grid-4 keep-2">
                <a class="product-card" href="{{ route('toko.catalog') }}">
                    <div class="product-card__img"><img src="/assets/img/produk/gamis-alesha.webp" alt="Gamis Alesha" loading="lazy" width="400" height="400"><span class="badge badge--gold">PO</span></div>
                    <div class="product-card__body">
                        <span class="small semibold">Gamis Alesha</span>
                        <span class="price-old">Rp 239.000</span>
                        <span class="price">Rp 215.000</span>
                    </div>
                </a>
                <div class="stack gap-3">
                    <div class="progress" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress__bar" style="width:72%"></div>
                    </div>
                    <div class="progress progress--gold" role="progressbar" aria-valuenow="92" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress__bar" style="width:92%"></div>
                    </div>
                    <div class="progress progress--success" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress__bar" style="width:100%"></div>
                    </div>
                    <div class="kv"><span>Subtotal</span><span>Rp 17.888.000</span></div>
                    <div class="kv kv--total"><span>Total</span><span>Rp 24.300.000</span></div>
                </div>
                <div class="stack gap-3">
                    <div class="cell-user">
                        <span class="avatar" aria-hidden="true">NC</span>
                        <div class="cell-user__meta"><span class="semibold">Nisa Collection</span><span class="xs subtle">Reseller</span></div>
                    </div>
                    <div class="cell-user">
                        <span class="avatar avatar--accent" aria-hidden="true">TZ</span>
                        <div class="cell-user__meta"><span class="semibold">Toko Zahwa</span><span class="xs subtle">Distributor</span></div>
                    </div>
                    <div class="row gap-2">
                        <span class="avatar" aria-hidden="true">RA</span>
                        <span class="avatar avatar--accent" aria-hidden="true">NL</span>
                        <span class="avatar avatar--lg" aria-hidden="true">SN</span>
                    </div>
                </div>
                <div class="stack gap-2">
                    <div class="alert"><x-icon name="info" size="sm" /><span>Alert info</span></div>
                    <div class="alert alert--success"><x-icon name="check" size="sm" /><span>Alert sukses</span></div>
                    <div class="alert alert--warning"><x-icon name="clock" size="sm" /><span>Alert peringatan</span></div>
                    <div class="alert alert--note"><x-icon name="tag" size="sm" /><span>Alert catatan</span></div>
                </div>
            </div>
        </section>
        <section class="doc-section" id="data">
            <div>
                <h2 class="h2">Tabel &amp; navigasi data</h2>
                <p class="small muted mt-1">Bungkus tabel dengan <code class="code-tag">.table-wrap</code> supaya menggulir di HP.</p>
            </div>
            <div class="card">
                <div class="tabs" role="tablist" data-tabs>
                    <button class="tab" role="tab" id="sg-t0" aria-controls="sg-p0" aria-selected="true">
                        Semua
                        <span class="count">248</span>
                    </button>
                    <button class="tab" role="tab" id="sg-t1" aria-controls="sg-p1" aria-selected="false" tabindex="-1">
                        Menunggu DP
                        <span class="count">41</span>
                    </button>
                    <button class="tab" role="tab" id="sg-t2" aria-controls="sg-p2" aria-selected="false" tabindex="-1">
                        Lunas
                        <span class="count">31</span>
                    </button>
                </div>
                <div class="table-wrap" id="sg-p0" role="tabpanel">
                    <table class="table">
                        <thead>
                            <tr><th>No.</th><th>Mitra</th><th class="t-right">Total</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="semibold">PO-2B-0253</td>
                                <td>
                                    <div class="cell-user">
                                        <span class="avatar" aria-hidden="true">NC</span>
                                        <div class="cell-user__meta">
                                            <span class="semibold">Nisa Collection</span>
                                            <span class="xs subtle">Reseller</span>
                                        </div>
                                    </div>
                                </td>
                                <td class="t-right num">Rp 2.122.000</td>
                                <td><span class="badge badge--success">DP lunas</span></td>
                            </tr>
                            <tr>
                                <td class="semibold">PO-2B-0247</td>
                                <td>
                                    <div class="cell-user">
                                        <span class="avatar" aria-hidden="true">AH</span>
                                        <div class="cell-user__meta">
                                            <span class="semibold">Annisa Hijab</span>
                                            <span class="xs subtle">Agen</span>
                                        </div>
                                    </div>
                                </td>
                                <td class="t-right num">Rp 7.560.000</td>
                                <td><span class="badge badge--warning">Menunggu DP</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="empty" id="sg-p1" role="tabpanel" hidden>
                    <p>Panel 2</p>
                </div>
                <div class="empty" id="sg-p2" role="tabpanel" hidden>
                    <p>Panel 3</p>
                </div>
                <div class="row between wrap gap-3" style="padding:14px 16px;border-top:1px solid var(--border)">
                    <span class="small muted">Menampilkan 1–8 dari 248</span>
                    <nav class="pager" aria-label="Halaman">
                        <a href="#" aria-label="Sebelumnya"><x-icon name="chevL" size="sm" /></a>
                        <a class="is-active" href="#" aria-current="page">1</a>
                        <a href="#">2</a>
                        <a href="#">3</a>
                        <span>…</span>
                        <a href="#">31</a>
                        <a href="#" aria-label="Berikutnya"><x-icon name="chevR" size="sm" /></a>
                    </nav>
                </div>
            </div>
        </section>
        <section class="doc-section" id="navigasi">
            <div>
                <h2 class="h2">Navigasi &amp; langkah</h2>
            </div>
            <div class="segmented" role="tablist" aria-label="Periode bayar" data-tabs>
                <button role="tab" type="button" aria-selected="true">Bulanan</button>
                <button role="tab" type="button" aria-selected="false" tabindex="-1">Tahunan</button>
            </div>
            <nav class="steps">
                <span class="step is-done">
                    <span class="step__num"><x-icon name="check" size="sm" /></span>
                    <span class="step__label small semibold">Profil</span>
                </span>
                <span class="step is-current"><span class="step__num">2</span><span class="step__label small semibold">Harga</span></span>
                <span class="step"><span class="step__num">3</span><span class="step__label small semibold">Produk</span></span>
                <span class="step"><span class="step__num">4</span><span class="step__label small semibold">Mitra</span></span>
            </nav>
            <div class="countdown" data-countdown="5400"><span>00</span>:<span>00</span>:<span>00</span></div>
        </section>
        <section class="doc-section" id="overlay">
            <div>
                <h2 class="h2">Modal, sheet, toast</h2>
                <p class="small muted mt-1">Pakai <code class="code-tag">data-open=&quot;id&quot;</code> dan <code class="code-tag">data-close</code>. Toast: <code class="code-tag">data-toast='{&quot;title&quot;:&quot;…&quot;}'</code> atau <code class="code-tag">Prapesan.toast()</code>.</p>
            </div>
            <div class="row wrap gap-3">
                <button class="btn btn--primary" type="button" data-open="sg-modal"><span>Buka modal</span></button>
                <button class="btn btn--secondary" type="button" data-open="sg-sheet"><span>Buka sheet</span></button>
                <button class="btn btn--secondary" type="button" data-toast="{&quot;title&quot;:&quot;Pembayaran dicatat&quot;,&quot;desc&quot;:&quot;INV-0390 · Annisa Hijab&quot;}">
                    <span>Toast sukses</span>
                </button>
                <button class="btn btn--secondary" type="button" data-toast="{&quot;title&quot;:&quot;Produk dihapus&quot;,&quot;tone&quot;:&quot;light&quot;,&quot;action&quot;:&quot;Urungkan&quot;}">
                    <span>Toast terang + aksi</span>
                </button>
                <button class="btn btn--accent" type="button" data-confetti-click><span>Konfeti</span></button>
                <span class="small muted">atau tekan <span class="kbd">Ctrl</span> + <span class="kbd">K</span> di dashboard</span>
            </div>
            <div class="row wrap gap-4">
                <div class="skeleton" style="width:220px;height:16px"></div>
                <div class="skeleton" style="width:44px;height:44px;border-radius:50%"></div>
                <span class="spinner"></span>
            </div>
            <dialog class="modal" id="sg-modal" aria-labelledby="sg-modal-title">
                <div class="modal__head">
                    <span class="icon-box icon-box--warning"><x-icon name="alert" /></span>
                    <div class="stack gap-1">
                        <h2 class="modal__title" id="sg-modal-title">Tutup PO sekarang?</h2>
                    </div>
                    <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
                </div>
                <div class="modal__body">
                    <p class="small muted">Contoh modal konfirmasi dengan ikon dan dua aksi.</p>
                </div>
                <div class="modal__foot">
                    <button class="btn btn--secondary" type="button" data-close><span>Batal</span></button>
                    <button class="btn btn--primary" type="button" data-close><span>Ya, tutup</span></button>
                </div>
            </dialog>
            <dialog class="sheet" id="sg-sheet" aria-labelledby="sg-sheet-title">
                <span class="sheet__handle" aria-hidden="true"></span>
                <div class="row between gap-3" style="margin-bottom:14px">
                    <h2 class="h3" id="sg-sheet-title">Bottom sheet</h2>
                    <button class="modal__close" data-close aria-label="Tutup"><x-icon name="x" /></button>
                </div>
                <p class="small muted">Di HP muncul dari bawah, di desktop tampil seperti modal.</p>
                <button class="btn btn--primary btn--block" type="button" data-close><span>Tutup</span></button>
            </dialog>
        </section>
        <section class="doc-section" id="ikon">
            <div>
                <h2 class="h2">Ikon</h2>
                <p class="small muted mt-1">59 ikon garis (path Lucide, ISC). Di Next.js pakai <code class="code-tag">lucide-react</code>; di Laravel pakai <code class="code-tag">blade-lucide-icons</code> atau komponen SVG.</p>
            </div>
            <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px">
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="wifi" />
                    <span class="xs subtle">wifi</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="home" />
                    <span class="xs subtle">home</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="package" />
                    <span class="xs subtle">package</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="tag" />
                    <span class="xs subtle">tag</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="calendar" />
                    <span class="xs subtle">calendar</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="users" />
                    <span class="xs subtle">users</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="cart" />
                    <span class="xs subtle">cart</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="receipt" />
                    <span class="xs subtle">receipt</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chart" />
                    <span class="xs subtle">chart</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="settings" />
                    <span class="xs subtle">settings</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="card" />
                    <span class="xs subtle">card</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="search" />
                    <span class="xs subtle">search</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="bell" />
                    <span class="xs subtle">bell</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="plus" />
                    <span class="xs subtle">plus</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="minus" />
                    <span class="xs subtle">minus</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chevR" />
                    <span class="xs subtle">chevR</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chevD" />
                    <span class="xs subtle">chevD</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chevL" />
                    <span class="xs subtle">chevL</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chevU" />
                    <span class="xs subtle">chevU</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="check" />
                    <span class="xs subtle">check</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="download" />
                    <span class="xs subtle">download</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="upload" />
                    <span class="xs subtle">upload</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="filter" />
                    <span class="xs subtle">filter</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="arrowR" />
                    <span class="xs subtle">arrowR</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="menu" />
                    <span class="xs subtle">menu</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px"><x-icon name="x" /><span class="xs subtle">x</span></div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="layers" />
                    <span class="xs subtle">layers</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="file" />
                    <span class="xs subtle">file</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="wallet" />
                    <span class="xs subtle">wallet</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="truck" />
                    <span class="xs subtle">truck</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="user" />
                    <span class="xs subtle">user</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="clock" />
                    <span class="xs subtle">clock</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px"><x-icon name="qr" /><span class="xs subtle">qr</span></div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="chat" />
                    <span class="xs subtle">chat</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="shield" />
                    <span class="xs subtle">shield</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="link" />
                    <span class="xs subtle">link</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="more" />
                    <span class="xs subtle">more</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="image" />
                    <span class="xs subtle">image</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="logout" />
                    <span class="xs subtle">logout</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="copy" />
                    <span class="xs subtle">copy</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="eye" />
                    <span class="xs subtle">eye</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="trend" />
                    <span class="xs subtle">trend</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="sparkle" />
                    <span class="xs subtle">sparkle</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="grid" />
                    <span class="xs subtle">grid</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="phone" />
                    <span class="xs subtle">phone</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="edit" />
                    <span class="xs subtle">edit</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="trash" />
                    <span class="xs subtle">trash</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="alert" />
                    <span class="xs subtle">alert</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="info" />
                    <span class="xs subtle">info</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="heart" />
                    <span class="xs subtle">heart</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="share" />
                    <span class="xs subtle">share</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="pin" />
                    <span class="xs subtle">pin</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="bank" />
                    <span class="xs subtle">bank</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="printer" />
                    <span class="xs subtle">printer</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="lock" />
                    <span class="xs subtle">lock</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="globe" />
                    <span class="xs subtle">globe</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="send" />
                    <span class="xs subtle">send</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="sheet" />
                    <span class="xs subtle">sheet</span>
                </div>
                <div class="card stack gap-2" style="align-items:center;padding:12px 6px">
                    <x-icon name="star" />
                    <span class="xs subtle">star</span>
                </div>
            </div>
        </section>
        <p class="xs subtle mt-8">Prapesan · Dibangun oleh selesaiin.web.id</p>
    </main>
</x-layouts.base>
