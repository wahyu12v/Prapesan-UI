import icons from '@/lib/icons.json';

export type IconName = keyof typeof icons;

/** Ikon Lucide (lisensi ISC). Path diambil dari icons.json; bisa diganti `lucide-react` nanti. */
export default function Icon({ name, size, className }: { name: IconName; size?: 'sm' | 'lg'; className?: string }) {
  const cls = ['ic', size && `ic-${size}`, className].filter(Boolean).join(' ');
  return (
    <svg
      className={cls}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
