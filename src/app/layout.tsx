import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import type { ReactNode } from 'react';
import Interactions from '@/components/Interactions';
import Motion from '@/components/Motion';
import Demo from '@/components/Demo';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/layouts.css';
import '@/styles/extra.css';
import '@/styles/motion.css';
import '@/styles/landing.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  title: { template: '%s · Prapesan', default: 'Prapesan' },
  description: 'Prapesan: sistem pre order untuk UMKM Indonesia.',
};

export const viewport: Viewport = { themeColor: '#F3F5F9', viewportFit: 'cover' };

// Sebelum paint: pasang peran demo (src/demo/role.ts), lalu tandai bahwa animasi aktif (konten disembunyikan sampai koreografi masuk).
// Pengaman: bila JS gagal/terlambat, tanda dilepas setelah 2,5 detik agar konten tetap terlihat.
const moScript = `(function(){try{var r=JSON.parse(localStorage.getItem('prapesan-demo-v2')||'{}').role;if(r)document.documentElement.dataset.role=r}catch(e){}try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('mo');setTimeout(function(){if(!window.__moReady)d.classList.remove('mo')},2500)}catch(e){}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: moScript }} />
      </head>
      <body>
        {children}
        <Interactions />
        <Motion />
        <Demo />
      </body>
    </html>
  );
}
