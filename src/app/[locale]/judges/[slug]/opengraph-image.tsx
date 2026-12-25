import { getJudge } from '@/modules/fights';
import { shareText } from '@/components/molecules/share-facts/share-facts';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'How often an official judge agrees with the others';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const view = await getJudge((await params).slug);
  if (!view) return shareImage({ kicker: site.tagline, title: site.name });
  const { judge, peers } = view.tally;
  return shareImage({
    kicker: 'UFC judges by the numbers',
    title: judge.name,
    number: { value: shareText(peers, 'en'), label: 'same as the other judges' },
  });
}
