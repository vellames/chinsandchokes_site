import { getEras } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Who was our No. 1 of a division, year by year';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ division: string }> }) {
  const { division: slug } = await params;
  const division = (await getEras()).find((d) => d.slug === slug);
  if (!division) return shareImage({ kicker: site.tagline, title: site.name });
  return shareImage({
    kicker: 'The longest runs as our No. 1',
    title: `Who ruled ${division.name}?`,
    rows: [...division.reigns]
      .sort((a, b) => b.years - a.years)
      .map(({ fighter, years }) => ({
        name: fighter.name,
        value: years === 1 ? '1 year' : `${years} years`,
      })),
  });
}
