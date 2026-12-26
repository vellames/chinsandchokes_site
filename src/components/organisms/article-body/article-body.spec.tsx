import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { ArticleBody } from './article-body';

describe('ArticleBody', () => {
  it('opens a link to another site in a new tab, without passing our reputation on', () => {
    render(<ArticleBody markdown="Read [UFC Stats](https://ufcstats.com/fight/1)." />);

    const link = screen.getByRole('link', { name: 'UFC Stats' });
    expect(link).toHaveAttribute('href', 'https://ufcstats.com/fight/1');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer nofollow');
  });

  it('keeps a link to our own pages in the same tab', () => {
    render(<ArticleBody markdown="See [the rankings](/rankings)." />);

    const link = screen.getByRole('link', { name: 'the rankings' });
    expect(link).toHaveAttribute('href', '/rankings');
    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('rel');
  });

  it('keeps the reader in the language of the page, also when the story has our whole address', () => {
    render(
      <LocaleProvider locale="pt">
        <ArticleBody markdown="See [the rankings](/rankings), [Jon](http://localhost:3000/fighters/jon-jones) and [above](#top)." />
      </LocaleProvider>,
    );

    expect(screen.getByRole('link', { name: 'the rankings' })).toHaveAttribute(
      'href',
      '/pt/rankings',
    );
    const jon = screen.getByRole('link', { name: 'Jon' });
    expect(jon).toHaveAttribute('href', '/pt/fighters/jon-jones');
    expect(jon).not.toHaveAttribute('target');
    expect(screen.getByRole('link', { name: 'above' })).toHaveAttribute('href', '#top');
  });

  it('turns an image with a title into a lazy figure with a caption, outside any paragraph', () => {
    render(
      <ArticleBody markdown={'![The weigh-in](https://img.test/a.jpg "Photo: Ana / CC BY")'} />,
    );

    const image = screen.getByRole('img', { name: 'The weigh-in' });
    expect(image).toHaveAttribute('src', 'https://img.test/a.jpg');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(screen.getByRole('figure')).toHaveTextContent('Photo: Ana / CC BY');
    expect(image.closest('p')).toBeNull();
  });

  it('leaves the caption out when the image has no title, and the alt empty when there is none', () => {
    const { container } = render(<ArticleBody markdown="![](https://img.test/a.jpg)" />);

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    expect(container.querySelector('figcaption')).toBeNull();
  });

  it('keeps the paragraph when an image comes with text', () => {
    render(<ArticleBody markdown="Before ![Cage](https://img.test/a.jpg) after." />);

    expect(screen.getByRole('img', { name: 'Cage' }).closest('p')).toHaveTextContent(
      'Before after.',
    );
  });

  it('turns a top heading into a second-level one, as the page has its own headline', () => {
    render(<ArticleBody markdown={'# The fight\n\n## Round one'} />);

    expect(screen.getByRole('heading', { level: 2, name: 'The fight' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Round one' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
  });

  it('lets a wide table scroll sideways', () => {
    render(<ArticleBody markdown={'| Round | Score |\n| --- | --- |\n| 1 | 10–9 |'} />);

    const table = screen.getByRole('table');
    expect(table.parentElement).toHaveClass('overflow-x-auto');
    expect(screen.getByRole('columnheader', { name: 'Score' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '10–9' })).toBeInTheDocument();
  });

  it('ignores raw HTML typed in the source', () => {
    const { container } = render(
      <ArticleBody
        markdown={'Safe text.\n\n<script>alert(1)</script>\n\n<iframe src="x"></iframe>'}
      />,
    );

    expect(screen.getByText('Safe text.')).toBeInTheDocument();
    expect(container.querySelector('script, iframe')).toBeNull();
  });
});
