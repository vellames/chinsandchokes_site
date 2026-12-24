import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShareFacts, shareText } from './share-facts';

describe('ShareFacts', () => {
  it('shows each share as a percentage with what it means and a note', () => {
    render(
      <ShareFacts
        label="The numbers"
        facts={[
          { share: { same: 2, total: 3 }, text: 'same winner', note: 'All judges: 86%' },
          { share: { same: 1, total: 2 }, text: 'alone' },
        ]}
      />,
    );

    const items = within(screen.getByRole('list', { name: 'The numbers' })).getAllByRole(
      'listitem',
    );
    expect(items.map((li) => li.textContent)).toEqual([
      '66.7%same winnerAll judges: 86%',
      '50.0%alone',
    ]);
  });
});

describe('shareText', () => {
  it('is a dash when there was nothing to compare', () => {
    expect(shareText({ same: 0, total: 0 }, 'en')).toBe('–');
  });

  it('writes the number the way the language does', () => {
    expect(shareText({ same: 2, total: 3 }, 'en')).toBe('66.7%');
    expect(shareText({ same: 2, total: 3 }, 'pt')).toBe('66,7%');
  });
});
