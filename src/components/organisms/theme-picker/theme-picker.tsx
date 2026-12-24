'use client';

import { type ReactNode, useSyncExternalStore } from 'react';
import { useT } from '@/i18n/client';
import type { ClientMessages } from '@/i18n/messages/client';
import { isTheme, THEME_KEY, type Theme } from '@/lib/theme';

type Words = ClientMessages['theme'];

const OPTIONS = [
  { value: null, label: 'system' },
  { value: 'light', label: 'light' },
  { value: 'dark', label: 'dark' },
] as const satisfies readonly { value: Theme | null; label: keyof Words }[];

const CHANGED = 'themechange';

function subscribe(notify: () => void) {
  window.addEventListener(CHANGED, notify);
  return () => window.removeEventListener(CHANGED, notify);
}

function current(): Theme | null {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : null;
}

function pick(theme: Theme | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  try {
    if (theme) localStorage.setItem(THEME_KEY, theme);
    else localStorage.removeItem(THEME_KEY);
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
  window.dispatchEvent(new Event(CHANGED));
}

const DARK = '(prefers-color-scheme: dark)';

function subscribeShown(notify: () => void) {
  const system = window.matchMedia(DARK);
  const unsubscribe = subscribe(notify);
  system.addEventListener('change', notify);
  return () => {
    unsubscribe();
    system.removeEventListener('change', notify);
  };
}

/** The theme on screen, picked by the reader or by the system. */
const shown = (): Theme => current() ?? (window.matchMedia(DARK).matches ? 'dark' : 'light');

const ICONS: { value: Theme; label: keyof Words; icon: ReactNode }[] = [
  {
    value: 'light',
    label: 'lightTheme',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </>
    ),
  },
  {
    value: 'dark',
    label: 'darkTheme',
    icon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  },
];

/** Light or dark, one tap, in the header. Going back to the system is in the footer. */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeShown, shown, () => null);
  const t = useT().theme;
  return (
    <div role="group" aria-label={t.group} className="flex border border-edge">
      {ICONS.map(({ value, label, icon }) => (
        <button
          key={value}
          type="button"
          aria-label={t[label]}
          title={t[label]}
          aria-pressed={value === theme}
          onClick={() => pick(value)}
          className="flex h-9 w-11 cursor-pointer items-center justify-center text-muted hover:text-ink aria-pressed:bg-ink aria-pressed:text-page"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5 fill-none stroke-current stroke-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icon}
          </svg>
        </button>
      ))}
    </div>
  );
}

/** The site follows the system. This is for the reader who wants the other one. */
export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, current, () => null);
  const t = useT().theme;
  return (
    <div role="group" aria-label={t.group} className="flex flex-wrap gap-2">
      {OPTIONS.map(({ value, label }) => (
        <button
          key={label}
          type="button"
          aria-pressed={value === theme}
          onClick={() => pick(value)}
          className="chip"
        >
          {t[label]}
        </button>
      ))}
    </div>
  );
}
