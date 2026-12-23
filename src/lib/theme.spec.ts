import { afterEach, describe, expect, it, vi } from 'vitest';
import { isTheme, THEME_KEY, THEME_SCRIPT } from './theme';

describe('isTheme', () => {
  it.each(['light', 'dark'])('accepts %s', (value) => {
    expect(isTheme(value)).toBe(true);
  });

  it.each([['system'], ['Dark'], [''], [null], [undefined], [1]])('refuses %j', (value) => {
    expect(isTheme(value)).toBe(false);
  });
});

describe('THEME_SCRIPT', () => {
  /** Runs the script the way the page does, against a stand-in for the browser. */
  function run(stored: () => string | null) {
    const documentElement = { dataset: {} as Record<string, string> };
    const getItem = vi.fn(stored);
    vi.stubGlobal('localStorage', { getItem });
    vi.stubGlobal('document', { documentElement });

    new Function(THEME_SCRIPT)();

    return { theme: documentElement.dataset['theme'], getItem };
  }

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(['light', 'dark'])('sets the %s theme the reader picked', (picked) => {
    const { theme, getItem } = run(() => picked);

    expect(getItem).toHaveBeenCalledWith(THEME_KEY);
    expect(theme).toBe(picked);
  });

  it('leaves the choice to the system when the reader picked nothing', () => {
    expect(run(() => null).theme).toBeUndefined();
  });

  it('ignores a stored value that is not a theme', () => {
    expect(run(() => 'sepia').theme).toBeUndefined();
  });

  it('does not break the page when the storage is blocked', () => {
    const blocked = () => {
      throw new Error('SecurityError');
    };

    expect(run(blocked).theme).toBeUndefined();
  });
});
