import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderServer } from '@/testing/render-server';
import { ThemePicker, ThemeSwitch } from './theme-picker';

/** The system's "dark mode" setting, which jsdom does not have. */
function aSystem(dark: boolean) {
  const listeners = new Set<() => void>();
  const query = {
    matches: dark,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => query),
  );
  return {
    listeners,
    turn(to: 'light' | 'dark') {
      query.matches = to === 'dark';
      act(() => listeners.forEach((notify) => notify()));
    },
  };
}

const chosen = () => document.documentElement.dataset.theme;
const pressed = () => screen.getAllByRole('button', { pressed: true }).map((b) => b.textContent);
const icon = (name: 'Light theme' | 'Dark theme') => screen.getByRole('button', { name });

beforeEach(() => {
  aSystem(false);
});

afterEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('ThemePicker', () => {
  it('follows the system until the reader picks a theme', () => {
    render(<ThemePicker />);

    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument();
    expect(pressed()).toEqual(['System']);
  });

  it('shows the theme the reader picked on an earlier visit', () => {
    document.documentElement.dataset.theme = 'dark';

    render(<ThemePicker />);

    expect(pressed()).toEqual(['Dark']);
  });

  it('takes a theme it does not know for the system', () => {
    document.documentElement.dataset.theme = 'sepia';

    render(<ThemePicker />);

    expect(pressed()).toEqual(['System']);
  });

  it.each(['Light', 'Dark'] as const)('applies %s and remembers it', async (label) => {
    const user = userEvent.setup();
    render(<ThemePicker />);

    await user.click(screen.getByRole('button', { name: label }));

    expect(chosen()).toBe(label.toLowerCase());
    expect(localStorage.getItem('theme')).toBe(label.toLowerCase());
    expect(pressed()).toEqual([label]);
  });

  it('goes back to the system and forgets the choice', async () => {
    const user = userEvent.setup();
    document.documentElement.dataset.theme = 'light';
    localStorage.setItem('theme', 'light');
    render(<ThemePicker />);

    await user.click(screen.getByRole('button', { name: 'System' }));

    expect(chosen()).toBeUndefined();
    expect(localStorage.getItem('theme')).toBeNull();
    expect(pressed()).toEqual(['System']);
  });

  it('still changes the theme when the browser blocks storage', async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    render(<ThemePicker />);

    await user.click(screen.getByRole('button', { name: 'Dark' }));

    expect(chosen()).toBe('dark');
    expect(pressed()).toEqual(['Dark']);
  });

  it('stops listening when it leaves the page', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<ThemePicker />);

    unmount();

    expect(remove).toHaveBeenCalledWith('themechange', expect.any(Function));
  });
});

describe('ThemeSwitch', () => {
  it.each([
    [false, 'Light theme'],
    [true, 'Dark theme'],
  ] as const)('shows the theme of the system (dark: %s) as the one in use', (dark, label) => {
    aSystem(dark);

    render(<ThemeSwitch />);

    expect(icon(label)).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });

  it("shows the reader's choice over the system's", () => {
    aSystem(true);
    document.documentElement.dataset.theme = 'light';

    render(<ThemeSwitch />);

    expect(icon('Light theme')).toHaveAttribute('aria-pressed', 'true');
    expect(icon('Dark theme')).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches with one tap and remembers it', async () => {
    const user = userEvent.setup();
    render(<ThemeSwitch />);

    await user.click(icon('Dark theme'));

    expect(chosen()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(icon('Dark theme')).toHaveAttribute('aria-pressed', 'true');

    await user.click(icon('Light theme'));

    expect(chosen()).toBe('light');
    expect(icon('Light theme')).toHaveAttribute('aria-pressed', 'true');
    expect(icon('Dark theme')).toHaveAttribute('aria-pressed', 'false');
  });

  it('follows the system when it changes and the reader has not chosen', () => {
    const system = aSystem(false);
    render(<ThemeSwitch />);

    system.turn('dark');

    expect(icon('Dark theme')).toHaveAttribute('aria-pressed', 'true');
  });

  it('stops listening to the system when it leaves the page', () => {
    const system = aSystem(false);
    const { unmount } = render(<ThemeSwitch />);
    expect(system.listeners.size).toBe(1);

    unmount();

    expect(system.listeners.size).toBe(0);
  });

  it('names each icon for screen readers and on hover', () => {
    render(<ThemeSwitch />);

    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument();
    expect(icon('Light theme')).toHaveAttribute('title', 'Light theme');
    expect(icon('Dark theme')).toHaveAttribute('title', 'Dark theme');
  });

  it('marks no theme on the server, which cannot know it', async () => {
    const [switcher, picker] = [
      await renderServer(<ThemeSwitch />),
      await renderServer(<ThemePicker />),
    ];

    expect(switcher.querySelectorAll('[aria-pressed="true"]')).toHaveLength(0);
    expect(picker.querySelector('[aria-pressed="true"]')).toHaveTextContent('System');
  });
});

describe('ThemePicker and ThemeSwitch together', () => {
  it('keep each other up to date', async () => {
    const user = userEvent.setup();
    render(
      <>
        <ThemeSwitch />
        <ThemePicker />
      </>,
    );

    await user.click(icon('Dark theme'));

    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'System' }));

    expect(chosen()).toBeUndefined();
    expect(icon('Light theme')).toHaveAttribute('aria-pressed', 'true');
  });
});
