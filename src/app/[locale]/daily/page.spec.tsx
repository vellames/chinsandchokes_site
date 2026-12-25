import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { playDaily } from '@/modules/fights';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import DailyPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  playDaily: vi.fn(),
}));
vi.mock(import('next/server'), async (importOriginal) => ({
  ...(await importOriginal()),
  connection: async () => {},
}));

describe('/daily', () => {
  beforeEach(() => {
    vi.mocked(playDaily).mockResolvedValue({
      day: '2026-12-25',
      promotion: 'UFC',
      names: ['Ana Alves', 'Bia Braga'],
      rows: [],
      left: 6,
      state: 'playing',
      answer: null,
    });
  });

  it('opens the game of today and offers the names while typing', async () => {
    const container = await renderServer(<DailyPage />);
    const page = within(container);

    expect(playDaily).toHaveBeenCalledWith({ day: null, guesses: [] });
    expect(page.getByText('Fighter of the day · Dec 25, 2026')).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent("Who's the fighter?");
    expect(container.querySelectorAll('datalist option')).toHaveLength(2);
  });

  it('waits for the first import', async () => {
    vi.mocked(playDaily).mockResolvedValue(null);

    const page = within(await renderServer(<DailyPage />));

    expect(page.getByText(/after the first import/)).toBeInTheDocument();
  });

  it("takes its words from the reader's language, and has a canonical address", async () => {
    testLocale.set('pt');

    const meta = await generateMetadata();

    expect(meta.title).toBe(MESSAGES.pt.daily.meta.title);
    expect(meta.alternates?.canonical).toBe('/pt/daily');
  });
});
