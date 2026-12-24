import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
import { ShareBar } from './share-bar';

const URL = 'https://www.chinsandchokes.com/news/gane-keeps-belt';
const TITLE = 'Gane keeps the belt & more';

/** userEvent puts its own clipboard on `navigator`, so the spies come after it. */
function setup() {
  const user = userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, 'writeText');
  render(<ShareBar url={URL} title={TITLE} />);
  return { user, copy };
}

const button = () => screen.getByRole('button');

describe('ShareBar', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, 'share');
  });

  it('links straight to WhatsApp, X and Facebook with the story in the address', () => {
    setup();

    const url = 'https%3A%2F%2Fwww.chinsandchokes.com%2Fnews%2Fgane-keeps-belt';
    const text = 'Gane%20keeps%20the%20belt%20%26%20more';
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      `https://wa.me/?text=${text}%20${url}`,
    );
    expect(screen.getByRole('link', { name: 'X' })).toHaveAttribute(
      'href',
      `https://x.com/intent/post?text=${text}&url=${url}`,
    );
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    );
  });

  it('opens the direct links in a new tab without handing the page over', () => {
    setup();

    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it("opens the device's share sheet when there is one", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    const { user, copy } = setup();

    await user.click(button());

    expect(share).toHaveBeenCalledWith({ title: TITLE, url: URL });
    expect(copy).not.toHaveBeenCalled();
    expect(button()).toHaveTextContent('Send to a friend');
  });

  it('copies the link when the share sheet is cancelled or blocked', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('cancelled', 'AbortError'));
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    const { user, copy } = setup();

    await user.click(button());

    expect(copy).toHaveBeenCalledWith(URL);
    expect(button()).toHaveTextContent('Link copied');
  });

  it('copies the link on a device with no share sheet, and says so for two seconds', async () => {
    // Testing Library waits on a real timer between events, so the fake clock keeps running.
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const { user, copy } = setup();

    await user.click(button());

    expect(copy).toHaveBeenCalledWith(URL);
    expect(button()).toHaveTextContent('Link copied');

    act(() => {
      vi.advanceTimersByTime(1900);
    });
    expect(button()).toHaveTextContent('Link copied');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(button()).toHaveTextContent('Send to a friend');
  });

  it('claims nothing when the link could not be copied', async () => {
    const { user, copy } = setup();
    copy.mockRejectedValue(new Error('denied'));

    await user.click(button());

    expect(copy).toHaveBeenCalledWith(URL);
    expect(button()).toHaveTextContent('Send to a friend');
  });

  it('takes its words from the table of the language of the page', () => {
    render(
      <LocaleProvider locale="pt">
        <ShareBar url={URL} title={TITLE} />
      </LocaleProvider>,
    );

    expect(button()).toHaveTextContent(CLIENT_MESSAGES.pt.shareBar.send);
  });
});
