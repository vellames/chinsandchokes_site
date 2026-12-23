import Link from 'next/link';

/** Under the title of a long page: the main thing to do with it, then the way to each part. */
export function PageActions({
  main,
  parts,
}: {
  main: { href: string; label: string };
  parts: readonly { id: string; label: string }[];
}) {
  return (
    <nav aria-label="On this page" className="flex flex-wrap gap-2">
      <Link
        href={main.href}
        className="btn inline-flex min-h-11 items-center px-4 text-[0.9375rem]"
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
