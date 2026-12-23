import { within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderServer } from '@/testing/render-server';
import NotFound from './not-found';

describe('not found page', () => {
  it('says the page does not exist and offers the search and the way home', async () => {
    const page = within(await renderServer(<NotFound />));

    expect(page.getByText('404')).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Tapped out');
    expect(
      page.getByText("This page doesn't exist, or the story was taken down."),
    ).toBeInTheDocument();
    expect(page.getByRole('search')).toHaveAttribute('action', '/fighters');
    expect(page.getByRole('searchbox', { name: 'Find a fighter' })).toHaveAttribute('name', 'name');
    expect(page.getByRole('link', { name: 'Back to the front page' })).toHaveAttribute('href', '/');
  });
});
