import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Memuat (skeleton)' };

export default function Page() {
  return (
    <AppShell active="Beranda" heading={<>Assalamualaikum, Rina</>} sub={<>Memuat data terbaru…</>}>
      <div className="grid grid-4 keep-2" aria-busy="true">
        <div className="card stat">
          <span className="skeleton" style={{ height: '14px', width: '60%' }} />
          <span className="skeleton" style={{ height: '28px', width: '80%' }} />
          <span className="skeleton" style={{ height: '12px', width: '50%' }} />
        </div>
        <div className="card stat">
          <span className="skeleton" style={{ height: '14px', width: '60%' }} />
          <span className="skeleton" style={{ height: '28px', width: '80%' }} />
          <span className="skeleton" style={{ height: '12px', width: '50%' }} />
        </div>
        <div className="card stat">
          <span className="skeleton" style={{ height: '14px', width: '60%' }} />
          <span className="skeleton" style={{ height: '28px', width: '80%' }} />
          <span className="skeleton" style={{ height: '12px', width: '50%' }} />
        </div>
        <div className="card stat">
          <span className="skeleton" style={{ height: '14px', width: '60%' }} />
          <span className="skeleton" style={{ height: '28px', width: '80%' }} />
          <span className="skeleton" style={{ height: '12px', width: '50%' }} />
        </div>
      </div>
      <div className="card card--pad stack gap-4">
        <div className="row gap-4">
          <span className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span className="skeleton grow" style={{ height: '14px' }} />
          <span className="skeleton" style={{ width: '120px', height: '14px' }} />
        </div>
        <div className="row gap-4">
          <span className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span className="skeleton grow" style={{ height: '14px' }} />
          <span className="skeleton" style={{ width: '120px', height: '14px' }} />
        </div>
        <div className="row gap-4">
          <span className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span className="skeleton grow" style={{ height: '14px' }} />
          <span className="skeleton" style={{ width: '120px', height: '14px' }} />
        </div>
        <div className="row gap-4">
          <span className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span className="skeleton grow" style={{ height: '14px' }} />
          <span className="skeleton" style={{ width: '120px', height: '14px' }} />
        </div>
        <div className="row gap-4">
          <span className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span className="skeleton grow" style={{ height: '14px' }} />
          <span className="skeleton" style={{ width: '120px', height: '14px' }} />
        </div>
      </div>
    </AppShell>
  );
}
