import { render, screen } from '@testing-library/react';
import { locale } from 'next/root-params';
import { describe, expect, it, vi } from 'vitest';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import { MESSAGES } from './messages';
import { getLocale, getT, useLocale, useT } from './server';

vi.mock('next/root-params', { spy: true });

function Sync() {
  const t = useT();
  return <p lang={useLocale()}>{t.chrome.skipToContent}</p>;
}

async function Async() {
  const t = await getT();
  return <p lang={await getLocale()}>{t.chrome.skipToContent}</p>;
}

describe('the language of a server component', () => {
  it('is English unless the page says otherwise', async () => {
    render(<Sync />);

    expect(screen.getByText(MESSAGES.en.chrome.skipToContent)).toHaveAttribute('lang', 'en');
    await expect(getT()).resolves.toBe(MESSAGES.en);
  });

  it('is the language of the page, for a component that waits and for one that does not', async () => {
    testLocale.set('pt');

    render(<Sync />);
    const page = await renderServer(<Async />);

    expect(screen.getAllByText(MESSAGES.pt.chrome.skipToContent)).toHaveLength(2);
    expect(page.querySelector('p')).toHaveAttribute('lang', 'pt');
  });

  it('is English for a language we do not have', async () => {
    vi.mocked(locale).mockResolvedValueOnce('xx');

    await expect(getLocale()).resolves.toBe('en');
  });
});
