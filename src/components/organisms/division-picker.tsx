'use client';

import Link from 'next/link';
import { type ReactNode, useState } from 'react';

/** One division at a time. The lists are rendered on the server and only shown or hidden here. */
export function DivisionPicker({
  divisions,
  initial,
}: {
  divisions: readonly { slug: string; name: string; href: string; list: ReactNode }[];
  initial: string;
}) {
  const [open, setOpen] = useState(initial);
  const picked = divisions.find((d) => d.slug === open) ?? divisions[0];
  return (
    <>
      <div role="group" aria-label="Division" className="mb-5 flex flex-wrap gap-2">
        {divisions.map(({ slug, name }) => {
          const on = slug === picked?.slug;
          return (
            <button
              key={slug}
              type="button"
              aria-pressed={on}
              onClick={() => setOpen(slug)}
              className="chip"
            >
              {name}
            </button>
          );
        })}
      </div>
      {picked && (
        <>
          {picked.list}
          <Link href={picked.href} className="mt-2 inline-block py-2.5 link">
            Full {picked.name} ranking
          </Link>
        </>
      )}
    </>
  );
}
