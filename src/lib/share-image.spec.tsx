import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { SHARE_SIZE, type ShareCard, shareImage } from './share-image';

/** Stands in for next/og: keeps what it was asked to draw, so a spec can render it as HTML. */
const { Drawing } = vi.hoisted(() => ({
  Drawing: class {
    constructor(
      readonly element: ReactElement,
      readonly options: {
        width: number;
        height: number;
        fonts: { name: string; data: Buffer; weight: number }[];
      },
    ) {}
  },
}));
vi.mock('next/og', () => ({ ImageResponse: Drawing }));

const LIME = '#e7fc38';
const BONE = '#f4f1e8';

async function draw(card: ShareCard) {
  const image: unknown = await shareImage(card);
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return { ...render(image.element), options: image.options };
}

describe('shareImage', () => {
  it('draws the kicker, the title and the wordmark at the size of a shared link', async () => {
    const { container, options } = await draw({ kicker: 'UFC 1', title: 'Alves vs. Braga' });

    expect(screen.getByText('UFC 1')).toBeInTheDocument();
    expect(screen.getByText('Alves vs. Braga')).toBeInTheDocument();
    expect(container.querySelector('img')?.getAttribute('src')).toMatch(
      /^data:image\/png;base64,.{100,}/,
    );
    expect(options).toMatchObject({ width: 1200, height: 630 });
    expect(SHARE_SIZE).toEqual({ width: 1200, height: 630 });
  });

  it('draws with the brand font, loaded from the project', async () => {
    const { options } = await draw({ kicker: 'UFC 1', title: 'Alves vs. Braga' });

    expect(options.fonts).toHaveLength(1);
    expect(options.fonts[0]).toMatchObject({ name: 'Barlow', weight: 800 });
    expect(options.fonts[0]?.data.byteLength).toBeGreaterThan(1000);
  });

  it.each([
    [14, '170px'],
    [15, '132px'],
    [26, '132px'],
    [27, '104px'],
    [40, '104px'],
    [41, '84px'],
  ])('shrinks a title of %i letters to %s', async (length, size) => {
    const title = 'A'.repeat(length);

    await draw({ kicker: 'UFC 1', title });

    expect(screen.getByText(title)).toHaveStyle({ fontSize: size });
  });

  it('closes with a lime bar when there is nothing else to show', async () => {
    const { container } = await draw({ kicker: 'UFC 1', title: 'Alves vs. Braga' });

    expect(container.firstElementChild?.lastElementChild).toHaveStyle({
      background: LIME,
      width: '220px',
    });
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it('draws one number in lime with what it means', async () => {
    await draw({
      kicker: 'UFC 1',
      title: 'Ana Alves',
      number: { value: '+45', label: 'Elo for Alves' },
    });

    expect(screen.getByText('+45')).toHaveStyle({ color: LIME });
    expect(screen.getByText('Elo for Alves')).toBeInTheDocument();
  });

  it('lists at most five numbered rows, the first one in lime, under a smaller title', async () => {
    const names = ['Ana', 'Bia', 'Cia', 'Dani', 'Eva', 'Fabi'];

    await draw({
      kicker: 'Our ranking',
      title: 'Lightweight',
      rows: names.map((name, i) => ({ name, value: String(2000 - i) })),
    });

    expect(screen.getByText('Lightweight')).toHaveStyle({ fontSize: '104px' });
    expect(screen.getByText('1 Ana').parentElement).toHaveStyle({ color: LIME });
    expect(screen.getByText('2 Bia').parentElement).toHaveStyle({ color: BONE });
    expect(screen.getByText('5 Eva')).toBeInTheDocument();
    expect(screen.getByText('1996')).toBeInTheDocument();
    expect(screen.queryByText(/Fabi/)).not.toBeInTheDocument();
  });

  it('keeps a long title small above the rows', async () => {
    const title = 'A'.repeat(41);

    await draw({ kicker: 'Our ranking', title, rows: [{ name: 'Ana', value: '2000' }] });

    expect(screen.getByText(title)).toHaveStyle({ fontSize: '84px' });
  });

  it.each([
    [{ a: 63, b: 37 }, LIME, BONE],
    [{ a: 37, b: 63 }, BONE, LIME],
    [{ a: 50, b: 50 }, LIME, BONE],
  ])('draws the split %o with the higher share in lime', async (split, colorA, colorB) => {
    const { container } = await draw({ kicker: 'Who our Elo favors', title: 'A vs. B', split });

    const [a, b] = [...container.querySelectorAll('span')].filter((s) =>
      s.textContent.endsWith('%'),
    );
    expect(a).toHaveTextContent(`${split.a}%`);
    expect(a).toHaveStyle({ color: colorA });
    expect(b).toHaveTextContent(`${split.b}%`);
    expect(b).toHaveStyle({ color: colorB });
    const [barA, barB] = [...container.querySelectorAll('div')].filter(
      (d) => d.style.width.endsWith('%') && d.style.width !== '100%',
    );
    expect(barA).toHaveStyle({ width: `${split.a}%`, background: colorA });
    expect(barB).toHaveStyle({ width: `${split.b}%`, background: colorB });
  });

  it('shows the rows and not the split when it gets both', async () => {
    await draw({
      kicker: 'Our ranking',
      title: 'Lightweight',
      rows: [{ name: 'Ana', value: '2000' }],
      split: { a: 63, b: 37 },
    });

    expect(screen.getByText('1 Ana')).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });
});
