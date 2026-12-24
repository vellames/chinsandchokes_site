import type { Source } from '@/modules/news';
import { useT } from '@/i18n/server';

/** "How we know": the sources behind the reporting (persona: show how you know). */
export function SourcesBox({ sources }: { sources: readonly Source[] }) {
  const t = useT().profileParts.sourcesBox;
  if (sources.length === 0) return null;
  return (
    <aside className="mt-12 card px-5 py-4">
      <p className="subtitle">{t.title}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {sources.map((s) => (
          <li key={`${s.label}-${s.url ?? ''}`}>
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-ink underline decoration-mark underline-offset-4 hover:underline "
              >
                {s.label}
              </a>
            ) : (
              <span className="text-muted">{s.label}</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
