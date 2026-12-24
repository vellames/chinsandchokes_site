import type { Locale } from '@/core/locale';
import { formatNumber } from '@/core/format';
import { judges, type Share } from '@/modules/fights';
import { useLocale } from '@/i18n/server';

export interface ShareFact {
  readonly share: Share;
  /** What the percentage counts, as the end of a sentence that starts with the number. */
  readonly text: string;
  /** The same number for a wider group, to read this one against. */
  readonly note?: string;
}

/** "86.8%" ("86,8 %" in French), always with one decimal place, or a dash when there was nothing to compare. */
export function shareText(share: Share, locale: Locale): string {
  const value = judges.percent(share);
  if (value === null) return '–';
  return formatNumber(value / 100, locale, {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

/** Up to three percentages side by side, each with what it means. */
export function ShareFacts({ label, facts }: { label: string; facts: readonly ShareFact[] }) {
  const locale = useLocale();
  return (
    <ul
      aria-label={label}
      className="card grid divide-line max-sm:divide-y sm:grid-cols-3 sm:divide-x"
    >
      {facts.map(({ share, text, note }) => (
        <li key={text} className="p-5">
          <span className="figure block">{shareText(share, locale)}</span>
          <span className="mt-1.5 block leading-snug">{text}</span>
          {note && <span className="mt-1.5 block text-sm text-muted">{note}</span>}
        </li>
      ))}
    </ul>
  );
}
