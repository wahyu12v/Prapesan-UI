<x-layouts.site title="Jadwalkan demo" active="Demo">
    <section class="section">
        <div class="container grid grid-2" style="gap:56px;align-items:start">
            <div class="stack gap-6">
                <span class="eyebrow">Jadwalkan demo</span>
                <h1 class="display">Lihat Prapesan jalan dengan data usahamu</h1>
                <p class="lead">Demo 30 menit lewat Google Meet. Kami siapkan contoh katalog sesuai jenis usahamu.</p>
                <div class="row gap-4">
                    <span class="icon-box icon-box--accent icon-box--lg"><x-icon name="clock" /></span>
                    <div>
                        <h2 class="h4">Durasi 30 menit</h2>
                        <p class="small muted">Tanya jawab sepuasnya</p>
                    </div>
                </div>
                <div class="row gap-4">
                    <span class="icon-box icon-box--accent icon-box--lg"><x-icon name="sheet" /></span>
                    <div>
                        <h2 class="h4">Bawa spreadsheet lamamu</h2>
                        <p class="small muted">Kami tunjukkan cara import</p>
                    </div>
                </div>
                <div class="row gap-4">
                    <span class="icon-box icon-box--accent icon-box--lg"><x-icon name="chat" /></span>
                    <div>
                        <h2 class="h4">Lebih suka chat?</h2>
                        <p class="small muted">WhatsApp, respons kurang dari 1 jam</p>
                    </div>
                </div>
            </div>
            <form class="card card--raised card--pad stack gap-5" data-demo novalidate="">
                <h2 class="h3">Isi data singkat</h2>
                <div class="grid grid-2" style="gap:16px">
                    <div class="field">
                        <label class="label" for="f-qdnh5a">Nama</label>
                        <input class="input" id="f-qdnh5a" type="text" placeholder="Nama lengkap" required name="f-qdnh5a">
                    </div>
                    <div class="field">
                        <label class="label" for="f-s04eb8">No. WhatsApp</label>
                        <div class="input-group">
                            <span class="input-group__addon">+62</span>
                            <input class="input" id="f-s04eb8" type="tel" placeholder="812 3456 7890" required name="f-s04eb8">
                        </div>
                    </div>
                </div>
                <div class="field">
                    <label class="label" for="f-c63nf2">Nama usaha</label>
                    <input class="input" id="f-c63nf2" type="text" placeholder="Contoh: Dapur Bu Ratna" required name="f-c63nf2">
                </div>
                <fieldset class="field" style="border:0">
                    <legend class="label" style="margin-bottom:6px">Jenis usaha</legend>
                    <div class="chips" data-chip-group="single">
                        <button class="chip" type="button" aria-pressed="false">Fashion &amp; hijab</button>
                        <button class="chip is-active" type="button" aria-pressed="true">Kuliner &amp; hampers</button>
                        <button class="chip" type="button" aria-pressed="false">Skincare</button>
                        <button class="chip" type="button" aria-pressed="false">Kerajinan</button>
                        <button class="chip" type="button" aria-pressed="false">Lainnya</button>
                    </div>
                </fieldset>
                <fieldset class="field" style="border:0">
                    <legend class="label" style="margin-bottom:6px">Pilih jadwal</legend>
                    <div class="grid" style="grid-template-columns:repeat(5,1fr);gap:8px">
                        <label class="option-card" style="align-items:center;padding:10px 0;gap:0">
                            <input type="radio" name="tgl">
                            <span class="xs subtle">Sen</span>
                            <span class="h4">15</span>
                        </label>
                        <label class="option-card" style="align-items:center;padding:10px 0;gap:0">
                            <input type="radio" name="tgl">
                            <span class="xs subtle">Sel</span>
                            <span class="h4">16</span>
                        </label>
                        <label class="option-card" style="align-items:center;padding:10px 0;gap:0">
                            <input type="radio" name="tgl" checked>
                            <span class="xs subtle">Rab</span>
                            <span class="h4">17</span>
                        </label>
                        <label class="option-card" style="align-items:center;padding:10px 0;gap:0">
                            <input type="radio" name="tgl">
                            <span class="xs subtle">Kam</span>
                            <span class="h4">18</span>
                        </label>
                        <label class="option-card" style="align-items:center;padding:10px 0;gap:0">
                            <input type="radio" name="tgl">
                            <span class="xs subtle">Jum</span>
                            <span class="h4">19</span>
                        </label>
                    </div>
                    <div class="chips" data-chip-group="single">
                        <button class="chip" type="button" aria-pressed="false">09.00</button>
                        <button class="chip" type="button" aria-pressed="false">10.30</button>
                        <button class="chip" type="button" aria-pressed="false">13.00</button>
                        <button class="chip is-active" type="button" aria-pressed="true">15.30</button>
                        <button class="chip" type="button" aria-pressed="false">19.30</button>
                    </div>
                </fieldset>
                <button class="btn btn--primary btn--lg btn--block" type="submit" data-toast="{&quot;title&quot;:&quot;Demo terjadwal&quot;,&quot;desc&quot;:&quot;Link Meet dikirim lewat WhatsApp&quot;}">
                    <span>Jadwalkan demo</span>
                </button>
                <p class="xs subtle t-center">Konfirmasi dan link Meet dikirim lewat WhatsApp.</p>
            </form>
        </div>
    </section>
</x-layouts.site>
