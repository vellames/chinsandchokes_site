"use client";

import { useSyncExternalStore } from "react";
import { isTheme, THEME_KEY, type Theme } from "@/lib/theme";

const OPTIONS = [
  { value: null, label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const satisfies readonly { value: Theme | null; label: string }[];

const CHANGED = "themechange";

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

/** The site follows the system. This is for the reader who wants the other one. */
export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, current, () => null);
  return (
    <div role="group" aria-label="Theme" className="flex flex-wrap gap-2">
      {OPTIONS.map(({ value, label }) => (
        <button key={label} type="button" aria-pressed={value === theme} onClick={() => pick(value)} className="chip">
          {label}
        </button>
      ))}
    </div>
  );
}
