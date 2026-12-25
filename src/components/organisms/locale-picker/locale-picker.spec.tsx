import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
import { goTo } from '@/lib/go-to';
import { LocalePicker } from './locale-picker';

vi.mock('@/lib/go-to', () => ({ goTo: vi.fn() }));

const picker = () => screen.getByRole('combobox', { name: 'Language' });

describe('LocalePicker', () => {
  afterEach(() => {
    document.cookie = 'locale=; path=/; max-age=0';
    window.history.replaceState(null, '', '/');
    vi.clearAllMocks();
  });

  it('offers the eight languages, each in its own words', () => {
    render(<LocalePicker />);

    expect(
      within(picker())
        .getAllByRole('option')
        .map((o) => [o.getAttribute('value'), o.textContent]),
    ).toEqual([
      ['en', 'English'],
      ['pt', 'Português'],
      ['es', 'Español'],
      ['it', 'Italiano'],
      ['ru', 'Русский'],
      ['fr', 'Français'],
      ['ja', '日本語'],
      ['zh', '中文'],
    ]);
  });

  it('shows the language of the page', () => {
    render(
      <LocaleProvider locale="fr">
        <LocalePicker />
      </LocaleProvider>,
    );

    expect(screen.getByRole('combobox', { name: CLIENT_MESSAGES.fr.language })).toHaveValue('fr');
    expect(screen.getByText('FR')).toBeInTheDocument();
  });

  it('remembers the pick for the whole site and opens the same page in it', async () => {
    window.history.replaceState(null, '', '/news?page=2#top');
    render(<LocalePicker />);

    await userEvent.selectOptions(picker(), 'Português');

    expect(document.cookie).toContain('locale=pt');
    expect(goTo).toHaveBeenCalledExactlyOnceWith('/pt/news?page=2#top');
  });

  it('takes the old language out of the address', async () => {
    window.history.replaceState(null, '', '/fr/rankings');
    render(
      <LocaleProvider locale="fr">
        <LocalePicker />
      </LocaleProvider>,
    );

    await userEvent.selectOptions(screen.getByRole('combobox'), 'English');

    expect(document.cookie).toContain('locale=en');
    expect(goTo).toHaveBeenCalledExactlyOnceWith('/rankings');
  });
});
