import type { Metadata, Viewport } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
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

const outfit = Outfit({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-outfit' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: { template: '%s · Prapesan', default: 'Prapesan' },
  description: 'Prapesan: sistem pre order untuk UMKM Indonesia.',
};

export const viewport: Viewport = { themeColor: '#14213D', viewportFit: 'cover' };

// Sebelum paint: tandai bahwa animasi aktif (konten disembunyikan sampai koreografi masuk).
// Pengaman: bila JS gagal/terlambat, tanda dilepas setelah 2,5 detik agar konten tetap terlihat.
const moScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('mo');setTimeout(function(){if(!window.__moReady)d.classList.remove('mo')},2500)}catch(e){}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${outfit.variable} ${jakarta.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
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
