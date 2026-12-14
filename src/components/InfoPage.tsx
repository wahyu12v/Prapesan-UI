import type { ReactNode } from 'react';
import SiteShell from './SiteShell';

export type InfoSection = { title: string; body: ReactNode };

/** Halaman teks sederhana di website publik (bantuan, privasi, syarat layanan). */
export default function InfoPage({ eyebrow, title, lead, updated, sections, aside }: {
  eyebrow: string; title: string; lead: string; updated?: string; sections: InfoSection[]; aside?: ReactNode;
}) {
  return (
    <SiteShell>
      <section className="section section--tight">
        <div className="container">
          <div className="section-head section-head--left">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="display">{title}</h1>
            <p className="lead">{lead}</p>
            {updated && <p className="small muted">Terakhir diperbarui {updated}</p>}
          </div>
          <div className="info-layout">
            <div className="stack gap-6 info-prose">
              {sections.map((s) => (
                <section key={s.title} className="stack gap-2" id={s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                  <h2 className="h3">{s.title}</h2>
                  {s.body}
                </section>
              ))}
            </div>
            {aside}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
