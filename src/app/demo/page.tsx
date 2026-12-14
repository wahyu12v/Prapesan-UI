import SiteShell from '@/components/SiteShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Jadwalkan demo' };

export default function Page() {
  return (
    <SiteShell active="Demo">
      <section className="section">
        <div className="container grid grid-2" style={{ gap: '56px', alignItems: 'start' }}>
          {' '}
          <div className="stack gap-6">
            <span className="eyebrow">Jadwalkan demo</span>
            <h1 className="display">Lihat Prapesan jalan dengan data usahamu</h1>
            <p className="lead">
              Demo 30 menit lewat Google Meet. Kami siapkan contoh katalog sesuai jenis usahamu.
            </p>{' '}
            <div className="row gap-4">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <div>
                <h2 className="h4">Durasi 30 menit</h2>
                <p className="small muted">Tanya jawab sepuasnya</p>
              </div>
            </div>
            <div className="row gap-4">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </span>
              <div>
                <h2 className="h4">Bawa spreadsheet lamamu</h2>
                <p className="small muted">Kami tunjukkan cara import</p>
              </div>
            </div>
            <div className="row gap-4">
              <span className="icon-box icon-box--accent icon-box--lg">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
              </span>
              <div>
                <h2 className="h4">Lebih suka chat?</h2>
                <p className="small muted">WhatsApp, respons kurang dari 1 jam</p>
              </div>
            </div>
          </div>{' '}
          <form className="card card--raised card--pad stack gap-5" data-demo="" noValidate>
            <h2 className="h3">Isi data singkat</h2>{' '}
            <div className="grid grid-2" style={{ gap: '16px' }}>
              <div className="field">
                <label className="label" htmlFor="f-qdnh5a">
                  Nama
                </label>
                <input
                  className="input"
                  id="f-qdnh5a"
                  name="f-qdnh5a"
                  type="text"
                  placeholder="Nama lengkap"
                  required
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="f-s04eb8">
                  No. WhatsApp
                </label>
                <div className="input-group">
                  <span className="input-group__addon">+62</span>
                  <input
                    className="input"
                    id="f-s04eb8"
                    name="f-s04eb8"
                    type="tel"
                    placeholder="812 3456 7890"
                    required
                  />
                </div>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-c63nf2">
                Nama usaha
              </label>
              <input
                className="input"
                id="f-c63nf2"
                name="f-c63nf2"
                type="text"
                placeholder="Contoh: Dapur Bu Ratna"
                required
              />
            </div>{' '}
            <fieldset className="field" style={{ border: '0' }}>
              <legend className="label" style={{ marginBottom: '6px' }}>
                Jenis usaha
              </legend>
              <div className="chips" data-chip-group="single">
                <button className="chip" type="button" aria-pressed="false">
                  Fashion &amp; hijab
                </button>
                <button className="chip is-active" type="button" aria-pressed="true">
                  Kuliner &amp; hampers
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  Skincare
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  Kerajinan
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  Lainnya
                </button>
              </div>
            </fieldset>{' '}
            <fieldset className="field" style={{ border: '0' }}>
              <legend className="label" style={{ marginBottom: '6px' }}>
                Pilih jadwal
              </legend>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(5,1fr)', gap: '8px' }}>
                <label className="option-card" style={{ alignItems: 'center', padding: '10px 0', gap: '0' }}>
                  <input type="radio" name="tgl" />
                  <span className="xs subtle">Sen</span>
                  <span className="h4">15</span>
                </label>
                <label className="option-card" style={{ alignItems: 'center', padding: '10px 0', gap: '0' }}>
                  <input type="radio" name="tgl" />
                  <span className="xs subtle">Sel</span>
                  <span className="h4">16</span>
                </label>
                <label className="option-card" style={{ alignItems: 'center', padding: '10px 0', gap: '0' }}>
                  <input type="radio" name="tgl" defaultChecked />
                  <span className="xs subtle">Rab</span>
                  <span className="h4">17</span>
                </label>
                <label className="option-card" style={{ alignItems: 'center', padding: '10px 0', gap: '0' }}>
                  <input type="radio" name="tgl" />
                  <span className="xs subtle">Kam</span>
                  <span className="h4">18</span>
                </label>
                <label className="option-card" style={{ alignItems: 'center', padding: '10px 0', gap: '0' }}>
                  <input type="radio" name="tgl" />
                  <span className="xs subtle">Jum</span>
                  <span className="h4">19</span>
                </label>
              </div>
              <div className="chips" data-chip-group="single">
                <button className="chip" type="button" aria-pressed="false">
                  09.00
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  10.30
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  13.00
                </button>
                <button className="chip is-active" type="button" aria-pressed="true">
                  15.30
                </button>
                <button className="chip" type="button" aria-pressed="false">
                  19.30
                </button>
              </div>
            </fieldset>{' '}
            <button
              className="btn btn--primary btn--lg btn--block"
              type="submit"
              data-toast={'{"title":"Demo terjadwal","desc":"Link Meet dikirim lewat WhatsApp"}'}
            >
              <span>Jadwalkan demo</span>
            </button>
            <p className="xs subtle t-center">Konfirmasi dan link Meet dikirim lewat WhatsApp.</p>
          </form>{' '}
        </div>
      </section>
    </SiteShell>
  );
}
