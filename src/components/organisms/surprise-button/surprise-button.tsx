'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { localePath } from '@/core/locale';
import { useLocale } from '@/i18n/client';

/** Goes to one of the pages by chance. The dice roll in the browser: the page itself is the same for everyone. */
export function SurpriseButton({
  hrefs,
  children,
}: {
  hrefs: readonly string[];
  children: ReactNode;
}) {
  const router = useRouter();
  const locale = useLocale();
  const go = () => {
    const href = hrefs[Math.floor(Math.random() * hrefs.length)];
    if (href) router.push(localePath(locale, href));
  };
  return (
    <button type="button" onClick={go} className="btn min-h-11 px-5">
      {children}
    </button>
  );
}
