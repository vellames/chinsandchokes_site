import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getFightsHub, getSimilarFighters, type SimilarFighters } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import SimilarPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getSimilarFighters: vi.fn(),
  getFightsHub: vi.fn(),
}));

const at = (value: number, place: number) => ({ value, place });
const alike = (name: string, closerThan: number) => ({
  fighter: aFighter(name),
  star: true,
  closerThan,
  gap: { habit: 'leg', more: true } as const,
});
const PAGE: SimilarFighters = {
  fighter: aFighter('Ana Alves'),
  women: true,
  hero: alike('Bia Braga', 0.9934),
  lines: [{ habit: 'landed', a: at(52, 0.6), b: at(80, 0.9) }],
  list: [alike('Cia Costa', 0.9999)],
  about: {
    ...alike('Duda Dias', 0.917),
    gaps: [{ habit: 'takedowns', a: at(5.9, 0.8), b: at(11.1, 0.9) }],
  },
};
const props = (search: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en', slug: 'ana-alves' }),
  searchParams: Promise.resolve(search),
});
const render = async (search?: Record<string, string>) =>
  within(await renderServer(<SimilarPage {...props(search)} />));

describe('/fighters/[slug]/similar', () => {
  beforeEach(() => vi.mocked(getSimilarFighters).mockResolvedValue(PAGE));

  it('opens with the closest star and how close it is', async () => {
    const page = await render();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Bia Braga is the closest star',
    );
    expect(page.getByText(/closer to Alves's than 99.3% of the women/)).toBeInTheDocument();
    expect(page.getByText(/not how good they are/)).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Seven habits, side by side' })).toBeInTheDocument();
    expect(getSimilarFighters).toHaveBeenCalledWith('ana-alves', false, 5);
  });

  it('lists the next ones with what sets them apart, and never rounds up to 100%', async () => {
    const page = await render();

    const row = page.getByRole('link', { name: /Cia Costa/ });
    expect(row).toHaveAttribute('href', '/fighters/cia-costa');
    expect(row).toHaveTextContent('More of the strikes hit the legs');
    expect(row).toHaveTextContent('99.9%');
  });

  it('can list everyone', async () => {
    const page = await render({ list: 'everyone' });

    expect(getSimilarFighters).toHaveBeenCalledWith('ana-alves', true, 5);
    expect(page.getByRole('heading', { name: 'The closest of all' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'Everyone' })).toHaveAttribute('aria-current', 'page');
  });

  it('answers the question about someone who is not on the list, with both numbers', async () => {
    const page = await render();

    expect(page.getByRole('heading', { name: 'What about Dias?' })).toBeInTheDocument();
    expect(page.getByRole('row', { name: /Takedown tries/ })).toHaveTextContent('5.911.1');
  });

  it('says so when no star is left, and drops the question', async () => {
    vi.mocked(getSimilarFighters).mockResolvedValue({
      ...PAGE,
      hero: { ...PAGE.hero, star: false },
      list: [],
      about: null,
    });

    const page = await render();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(/is the closest$/);
    expect(page.getByText(/Try the list with everyone/)).toBeInTheDocument();
    expect(page.queryByText(/What about/)).not.toBeInTheDocument();
  });

  it('is not found for a fighter we saw too little of', async () => {
    vi.mocked(getSimilarFighters).mockResolvedValue(null);

    await expect(renderServer(<SimilarPage {...props()} />)).rejects.toThrow();
    expect(await generateMetadata(props())).toEqual({});
  });

  it("takes its words from the reader's language, and has a canonical address", async () => {
    testLocale.set('pt');

    const meta = await generateMetadata(props());

    expect(meta.title).toBe(MESSAGES.pt.similar.meta.title('Ana Alves'));
    expect(meta.alternates?.canonical).toBe('/pt/fighters/ana-alves/similar');
  });

  it('prerenders one page, or none before the first import', async () => {
    vi.mocked(getFightsHub).mockResolvedValue({ latest: null } as never);

    expect(await generateStaticParams()).toEqual([{ slug: 'none' }]);
  });
});
