import { getGroup } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

/** As many as the page asks for, so both read the same cached answer. */
const SHOWN = 50;

export const alt = 'The best fighters of a country, by our Elo';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const group = await getGroup('country', (await params).slug, SHOWN);
  if (!group) return shareImage({ kicker: site.tagline, title: site.name });
  const best = group.men.best.length > 0 ? group.men.best : group.women.best;
  return shareImage({
    kicker: 'Highest Elo in the UFC',
    title: group.name,
    rows: best.slice(0, 5).map(({ name, peak }) => ({ name, value: String(peak.elo) })),
  });
}
