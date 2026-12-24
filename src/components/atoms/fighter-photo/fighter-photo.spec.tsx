import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aPhoto } from '@/modules/fights/testing/fighter-fixtures';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterPhoto } from './fighter-photo';

describe('FighterPhoto', () => {
  it('shows our drawing of the fighter', () => {
    render(<FighterPhoto fighter={{ ...aFighter('Petr Yan'), photo: aPhoto() }} sizes="320px" />);

    const drawing = screen.getByRole('img', { name: 'Drawing of Petr Yan' });
    expect(drawing.getAttribute('src')).toContain(encodeURIComponent('/fighters/petr-yan.webp'));
    expect(drawing).toHaveAttribute('sizes', '320px');
  });

  it('shows the name card while there is no photo', () => {
    render(<FighterPhoto fighter={aFighter('Petr Yan')} sizes="320px" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Yan')).toBeInTheDocument();
  });

  it('adds the flag of the country, with or without a photo', () => {
    render(
      <>
        <FighterPhoto
          fighter={{ ...aFighter('Petr Yan'), country: 'Russia', photo: aPhoto() }}
          sizes="320px"
        />
        <FighterPhoto fighter={{ ...aFighter('Song Yadong'), country: 'China' }} sizes="320px" />
      </>,
    );

    expect(screen.getByRole('img', { name: 'Russia' })).toHaveAttribute('src', '/flags/ru.svg');
    expect(screen.getByRole('img', { name: 'China' })).toHaveAttribute('src', '/flags/cn.svg');
  });

  it('loads right away at the top of a page, and only when it comes near otherwise', () => {
    const fighter = { ...aFighter('Petr Yan'), photo: aPhoto() };
    const { rerender } = render(<FighterPhoto fighter={fighter} sizes="320px" />);
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'lazy');

    rerender(<FighterPhoto fighter={fighter} sizes="320px" eager />);

    expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager');
  });
});
