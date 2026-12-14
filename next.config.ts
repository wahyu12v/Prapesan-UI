import type { NextConfig } from 'next';

// Situs demo statis: `npm run build` menghasilkan folder `out/` yang bisa di-hosting di mana saja (Vercel, Netlify, dll.).
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
