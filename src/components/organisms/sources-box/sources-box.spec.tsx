import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { SourcesBox } from './sources-box';

describe('SourcesBox', () => {
  it('renders nothing without sources', () => {
    const { container } = render(<SourcesBox sources={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('links each online source in a new tab, without vouching for it to search engines', () => {
    render(<SourcesBox sources={[{ label: 'UFC Stats', url: 'https://ufcstats.com' }]} />);

    const link = screen.getByRole('link', { name: 'UFC Stats' });
    expect(screen.getByText('How we know')).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://ufcstats.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer nofollow');
  });

  it('names a source that is not online without a link', () => {
    render(
      <SourcesBox
        sources={[
          { label: 'UFC Stats', url: 'https://ufcstats.com' },
          { label: 'ESPN broadcast', url: null },
        ]}
      />,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('ESPN broadcast')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'ESPN broadcast' })).not.toBeInTheDocument();
  });

  it("takes its title from the words of the reader's language", () => {
    testLocale.set('pt');

    render(<SourcesBox sources={[{ label: 'UFC Stats', url: 'https://ufcstats.com' }]} />);

    expect(screen.getByText(MESSAGES.pt.profileParts.sourcesBox.title)).toBeInTheDocument();
  });
});
