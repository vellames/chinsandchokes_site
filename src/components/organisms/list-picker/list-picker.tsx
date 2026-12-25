'use client';

import { type ReactNode, useState } from 'react';
import { Link } from '@/components/atoms/link/link';

/** One list at a time. The lists are rendered on the server and only shown or hidden here. */
export function ListPicker({
  label,
  lists,
  initial,
}: {
  label: string;
  /** `more` is the text of the link to the whole list, at `href`. */
  lists: readonly { slug: string; name: string; href: string; more: string; list: ReactNode }[];
  initial: string;
}) {
  const [open, setOpen] = useState(initial);
  const picked = lists.find((d) => d.slug === open) ?? lists[0];
  return (
    <>
      <div role="group" aria-label={label} className="mb-5 flex flex-wrap gap-2">
        {lists.map(({ slug, name }) => {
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
            {picked.more}
          </Link>
        </>
      )}
    </>
  );
}
