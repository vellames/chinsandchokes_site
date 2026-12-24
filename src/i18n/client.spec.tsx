import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider, useLocale, useT } from './client';
import { CLIENT_MESSAGES } from './messages/client';

function Button() {
  return <button lang={useLocale()}>{useT().error.retry}</button>;
}

describe('the language of a client component', () => {
  it('is English with no provider', () => {
    render(<Button />);

    expect(screen.getByRole('button', { name: CLIENT_MESSAGES.en.error.retry })).toHaveAttribute(
      'lang',
      'en',
    );
  });

  it('is the one the layout gives', () => {
    render(
      <LocaleProvider locale="ja">
        <Button />
      </LocaleProvider>,
    );

    expect(screen.getByRole('button', { name: CLIENT_MESSAGES.ja.error.retry })).toHaveAttribute(
      'lang',
      'ja',
    );
  });
});
