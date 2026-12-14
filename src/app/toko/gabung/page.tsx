import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Gabung jadi mitra Nurra Label' };

export default function Page() {
  return (
    <>
      <main className="auth-center">
        <div className="row gap-3">
          <span className="avatar avatar--lg avatar--accent" aria-hidden="true">
            NL
          </span>
          <div>
            <div className="h3">Nurra Label</div>
            <div className="xs subtle">Pekanbaru · gamis &amp; khimar syar'i</div>
          </div>
        </div>{' '}
        <div className="card card--raised auth-card stack gap-5">
          <div className="stack gap-2">
            <h1 className="h2">Gabung jadi mitra</h1>
            <p className="small muted">Daftar untuk melihat harga mitra, ikut PO, dan bayar DP langsung dari HP.</p>
          </div>{' '}
          <form className="stack gap-4" data-demo="/toko" noValidate>
            <div className="field">
              <label className="label" htmlFor="f-0jy42l">
                Nama toko / nama kamu
              </label>
              <input
                className="input"
                id="f-0jy42l"
                name="f-0jy42l"
                type="text"
                placeholder="Nisa Collection"
                required
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="f-n9kmhp">
                No. WhatsApp
              </label>
              <div className="input-group">
                <span className="input-group__addon">+62</span>
                <input
                  className="input"
                  id="f-n9kmhp"
                  name="f-n9kmhp"
                  type="tel"
                  placeholder="857 1234 9988"
                  required
                />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-vwkl6v">
                Kota
              </label>
              <input className="input" id="f-vwkl6v" name="f-vwkl6v" type="text" placeholder="Bandung" />
            </div>{' '}
            <fieldset className="field" style={{ border: '0' }}>
              <legend className="label" style={{ marginBottom: '6px' }}>
                Daftar sebagai
              </legend>
              <div className="grid grid-2" style={{ gap: '10px' }}>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="lvl" defaultChecked />
                  <span className="semibold">Reseller</span>
                  <span className="xs muted">Langsung aktif · min. 6 pcs</span>
                </label>
                <label className="option-card" style={{ position: 'relative' }}>
                  <input type="radio" name="lvl" />
                  <span className="semibold">Agen</span>
                  <span className="xs muted">Perlu persetujuan · min. 30 pcs</span>
                </label>
              </div>
            </fieldset>{' '}
            <button className="btn btn--primary btn--lg btn--block" type="submit">
              <span>Daftar &amp; lihat katalog</span>
            </button>
          </form>
          <p className="xs subtle t-center">Kode masuk dikirim lewat WhatsApp. Tanpa kata sandi.</p>
        </div>
        <span className="xs subtle">Ditenagai Prapesan · Dibangun oleh selesaiin.web.id</span>
      </main>
    </>
  );
}
