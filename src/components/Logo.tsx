import Link from 'next/link';

export function LogoMark({ dark = false }: { dark?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill={dark ? '#F7F3EA' : '#14213D'} />
      <path
        d="M11 25V9h6.2a5 5 0 0 1 0 10H11"
        fill="none"
        stroke={dark ? '#14213D' : '#F7F3EA'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="23.5" r="3.4" fill="#F2B705" />
    </svg>
  );
}

export default function Logo({ light = false, href = '/' }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className={`logo ${light ? 'logo--light' : ''}`} aria-label="Prapesan, ke beranda">
      <LogoMark dark={light} />
      <span>prapesan</span>
    </Link>
  );
}
