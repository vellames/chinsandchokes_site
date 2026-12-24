import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { rich } from './rich';

describe('rich', () => {
  it('turns the marked words into what the component says, where the sentence has them', () => {
    render(
      <p>
        {rich('Veja os <credits>créditos</credits> e o <b>método</b>.', {
          credits: (words) => <a href="https://example.test/credits">{words}</a>,
          b: (words) => <strong>{words}</strong>,
        })}
      </p>,
    );

    expect(screen.getByRole('paragraph')).toHaveTextContent('Veja os créditos e o método.');
    expect(screen.getByRole('link', { name: 'créditos' })).toHaveAttribute(
      'href',
      'https://example.test/credits',
    );
    expect(screen.getByText('método').tagName).toBe('STRONG');
  });

  it('leaves a sentence with no marks as it is', () => {
    render(<p>{rich('Nothing to see', {})}</p>);

    expect(screen.getByRole('paragraph')).toHaveTextContent(/^Nothing to see$/);
  });

  it('keeps a mark the component does not know as text', () => {
    render(<p>{rich('a <x>b</x> c', {})}</p>);

    expect(screen.getByRole('paragraph')).toHaveTextContent('a <x>b</x> c');
  });
});
