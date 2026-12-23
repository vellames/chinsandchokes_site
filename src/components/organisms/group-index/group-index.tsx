import Link from 'next/link';

/** Every country or team with a page, in alphabetical order. */
export function GroupIndex({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; name: string; size: number }[];
}) {
  return (
    <section id="all" className="mt-16 scroll-mt-32">
      <h2 className="title">{title}</h2>
      <p className="mt-2 mb-5 text-muted">With the number of fighters on this site.</p>
      <ul className="columns-2 gap-x-8 sm:columns-3 lg:columns-4">
        {items.map(({ href, name, size }) => (
          <li key={href} className="break-inside-avoid">
            <Link
              href={href}
              className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 hover:underline"
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
              <span className="text-sm text-muted tabular-nums">
                {size.toLocaleString('en-US')}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
