'use client';

import {
  intlTag,
  isLocale,
  LOCALE_NAMES,
  localePath,
  LOCALES,
  splitLocalePath,
} from '@/core/locale';
import { useLocale, useT } from '@/i18n/client';
import { goTo } from '@/lib/go-to';

/** The language of the site, in the header: the pick opens the same page at its address in that language. */
export function LocalePicker() {
  const locale = useLocale();
  const t = useT();
  return (
    <label className="relative flex h-9 items-center gap-1.5 border border-edge px-2.5 text-muted focus-within:outline-2 focus-within:outline-offset-2 hover:text-ink">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-5 fill-none stroke-current stroke-2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
      <span aria-hidden="true" className="kicker text-base max-sm:hidden">
        {locale.toUpperCase()}
      </span>
      <select
        aria-label={t.language}
        value={locale}
        onChange={(event) => {
          const picked = event.target.value;
          if (!isLocale(picked)) return;
          const { pathname, search, hash } = window.location;
          goTo(localePath(picked, `${splitLocalePath(pathname).path}${search}${hash}`));
        }}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      >
        {LOCALES.map((option) => (
          <option key={option} value={option} lang={intlTag(option)}>
            {LOCALE_NAMES[option]}
          </option>
        ))}
      </select>
    </label>
  );
}
