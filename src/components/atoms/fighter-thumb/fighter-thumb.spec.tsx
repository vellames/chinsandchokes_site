import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aPhoto } from '@/modules/fights/testing/fighter-fixtures';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterThumb, FightThumbs } from './fighter-thumb';

describe('FighterThumb', () => {
  it('shows the initials while there is no picture', () => {
    const { container } = render(
      <FighterThumb fighter={aFighter('Petr Yan')} className="size-12" />,
    );

    expect(screen.getByText('PY')).toHaveClass('size-12');
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('shows the face instead of the initials', () => {
    const { container } = render(
      <FighterThumb fighter={{ ...aFighter('Petr Yan'), photo: aPhoto() }} />,
    );

    const face = container.querySelector('img');
    expect(face?.getAttribute('src')).toContain(encodeURIComponent('/fighters/petr-yan.webp'));
    expect(face).toHaveAttribute('alt', '');
    expect(screen.queryByText('PY')).not.toBeInTheDocument();
  });

  it('adds the flag of the country', () => {
    const { container } = render(
      <FighterThumb fighter={{ ...aFighter('Petr Yan'), country: 'Russia' }} />,
    );

    expect(container.querySelector('img')).toHaveAttribute('src', '/flags/ru.svg');
  });

  it('is hidden from screen readers, because the name comes right after it', () => {
    const { container } = render(
      <FighterThumb fighter={{ ...aFighter('Petr Yan'), country: 'Russia' }} />,
    );

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});

describe('FightThumbs', () => {
  it('shows both fighters, in the order given', () => {
    const { container } = render(
      <FightThumbs fighters={[aFighter('Petr Yan'), aFighter('Song Yadong', 'Song')]} />,
    );

    expect(container).toHaveTextContent('PYSS');
  });
});
