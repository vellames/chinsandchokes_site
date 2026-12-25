import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MOST_CHOICES } from '@/lib/look-up-fighter';
import { aProfile } from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterChoices } from './fighter-choices';

const show = (choices: ReturnType<typeof aProfile>[]) =>
  render(
    <FighterChoices
      found={{ name: 'silva', fighter: null, value: 'silva', choices }}
      href={(slug) => `/pick/${slug}`}
    />,
  );

describe('FighterChoices', () => {
  it('asks which one, with a link that picks each', () => {
    show([aProfile('Ana Silva', { country: 'Brazil' })]);

    const link = screen.getByRole('link', { name: /Ana Silva/ });
    expect(link).toHaveAttribute('href', '/pick/ana-silva');
    expect(link).toHaveTextContent('Brazil');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('says that the name matches nobody', () => {
    show([]);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText(/silva/)).toBeInTheDocument();
  });

  it('says that there may be more when the list is full', () => {
    const { container } = show(
      Array.from({ length: MOST_CHOICES }, (_, i) =>
        aProfile(`Ana ${String.fromCharCode(65 + i)}silva`),
      ),
    );

    expect(container.querySelectorAll('p')).toHaveLength(2);
  });
});
