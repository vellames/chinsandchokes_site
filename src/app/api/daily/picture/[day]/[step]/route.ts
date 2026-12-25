import sharp from 'sharp';
import { getDailyPhoto, parseDay } from '@/modules/fights';
import { siteUrl } from '@/lib/site';

/** Squares across the drawing after 0, 1, 2... guesses. */
const SQUARES = [8, 10, 13, 16, 21, 28];

/**
 * The drawing of the fighter of the day, down to a few squares. It is made here, not in the browser, because the
 * address of the drawing has the name in it.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ day: string; step: string }> },
) {
  const { day, step } = await params;
  const width = /^\d$/.test(step) ? SQUARES[Number(step)] : undefined;
  const photo = width && parseDay(day) ? await getDailyPhoto(day) : null;
  if (!width || !photo) return new Response('Not found', { status: 404 });

  const drawing = await fetch(new URL(photo.url, siteUrl()));
  if (!drawing.ok) return new Response('No drawing', { status: 502 });
  const squares = await sharp(await drawing.arrayBuffer())
    .resize(width, Math.round((width * 5) / 4), { fit: 'cover' })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(squares), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' },
  });
}
