import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from './error';

describe('error page', () => {
  it('says the page could not be loaded, without the details of the error', () => {
    render(<ErrorPage error={new Error('connection refused')} reset={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Stand-up called');
    expect(screen.getByText("We couldn't load this page. Try again in a moment.")).toBeVisible();
    expect(screen.queryByText(/connection refused/)).not.toBeInTheDocument();
  });

  it('tries again when the reader asks', async () => {
    const reset = vi.fn();
    render(<ErrorPage error={new Error('boom')} reset={reset} />);

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(reset).toHaveBeenCalledOnce();
  });
});
