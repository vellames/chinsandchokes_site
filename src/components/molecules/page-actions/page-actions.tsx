import { Link } from '@/components/atoms/link/link';
import { useT } from '@/i18n/server';

/** Under the title of a long page: the main thing to do with it, then the way to each part. */
export function PageActions({
  main,
  parts,
  centered = false,
}: {
  main: { href: string; label: string };
  parts: readonly { id: string; label: string }[];
  /** In the middle, the main thing last for the eye: for the bottom of a band. */
  centered?: boolean;
}) {
  const t = useT().parts.pageActions;
  return (
    <nav
      aria-label={t.label}
      className={`flex flex-wrap gap-2 ${centered ? 'justify-center' : ''}`}
    >
      <Link
        href={main.href}
        className={`btn inline-flex min-h-11 items-center px-4 text-[0.9375rem] ${centered ? 'order-last' : ''}`}
      >
        {main.label}
      </Link>
      {parts.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className="chip">
          {label}
        </a>
      ))}
    </nav>
  );
}
