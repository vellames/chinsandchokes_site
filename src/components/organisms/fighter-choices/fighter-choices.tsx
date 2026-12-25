import { Link } from '@/components/atoms/link/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { career } from '@/modules/fights';
import { useLocale, useT } from '@/i18n/server';
import { countryName } from '@/lib/flags';
import { type FoundFighter, MOST_CHOICES } from '@/lib/look-up-fighter';

/** The name typed isn't one fighter: ask which one, or say that it matches nobody. */
export function FighterChoices({
  found,
  href,
}: {
  found: FoundFighter;
  /** The page with this fighter picked. */
  href: (slug: string) => string;
}) {
  const [t, locale] = [useT().compare, useLocale()];
  return (
    <div className="mt-8">
      <p className="text-lg">
        {found.choices.length > 0 ? t.which(found.name) : t.none(found.name)}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {found.choices.map((f) => (
          <li key={f.slug}>
            <Link
              href={href(f.slug)}
              className="flex items-center gap-3 card py-2 pr-4 pl-2 font-semibold hover:border-edge"
            >
              <FighterThumb fighter={f} />
              <span>
                {f.name}
                <span className="block text-sm font-normal text-muted">
                  {[f.country && countryName(f.country, locale), career.summaryRecord(f, locale)]
                    .filter(Boolean)
                    .join(', ')}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {found.choices.length === MOST_CHOICES && (
        <p className="mt-3 text-sm text-muted">{t.notListed}</p>
      )}
    </div>
  );
}
