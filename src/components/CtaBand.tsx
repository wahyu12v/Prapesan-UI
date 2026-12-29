import Link from 'next/link';
import Icon from './Icon';

/** Ajakan penutup halaman publik: lengan robot 3D turun dari tepi atas panel. */
export default function CtaBand() {
  return (
    <div className="cta-band lp-cta__band">
      <img src="/assets/img/3d/cta.webp" alt="" width="1200" height="1000" loading="lazy" />
      <div className="stack gap-5 lp-cta__copy">
        <h2 className="h1">Siap buka PO berikutnya tanpa ribet?</h2>
        <p className="lead">Coba gratis 14 hari, atau ngobrol dulu dengan tim kami. Setup dibantu sampai jalan.</p>
        <div className="row wrap gap-3">
          <Link className="btn btn--primary btn--lg" href="/daftar">
            <span>Coba gratis 14 hari</span>
          </Link>
          <a data-act="wa" className="btn btn--secondary btn--lg" href="#">
            <Icon name="chat" size="sm" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
