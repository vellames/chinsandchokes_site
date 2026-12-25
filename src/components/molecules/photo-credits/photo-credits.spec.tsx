import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aPhoto } from '@/modules/fights/testing/fighter-fixtures';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { PhotoCredits, PhotoSource } from './photo-credits';

const yan = { ...aFighter('Petr Yan'), photo: aPhoto() };
const song = {
  ...aFighter('Song Yadong'),
  photo: aPhoto({ author: 'John Roe', license: 'Public domain', licenseUrl: null }),
};

describe('PhotoSource', () => {
  it('links the author to the photo and the license to its text', () => {
    render(<PhotoSource photo={aPhoto()} />);

    const author = screen.getByRole('link', { name: 'Jane Doe' });
    const license = screen.getByRole('link', { name: 'CC BY 2.0' });
    expect(author).toHaveAttribute('href', 'https://commons.wikimedia.org/wiki/File:Petr_Yan.jpg');
    expect(author).toHaveAttribute('rel', 'noopener noreferrer');
    expect(license).toHaveAttribute('href', 'https://creativecommons.org/licenses/by/2.0/');
    expect(license).toHaveAttribute('rel', 'license noopener noreferrer');
  });

  it('writes a license without a page, like public domain, as plain text', () => {
    const { container } = render(<PhotoSource photo={song.photo} />);

    expect(container).toHaveTextContent(/^John Roe, Public domain$/);
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('writes only what is known about the photo', () => {
    const { container, rerender } = render(
      <PhotoSource photo={aPhoto({ license: null, licenseUrl: null, sourceUrl: null })} />,
    );
    expect(container).toHaveTextContent(/^Jane Doe$/);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();

    rerender(<PhotoSource photo={aPhoto({ author: null, sourceUrl: null })} />);
    expect(container).toHaveTextContent(/^CC BY 2\.0$/);
  });

  it('links to the site of the photo when the author is unknown', () => {
    render(<PhotoSource photo={aPhoto({ author: null, license: null, licenseUrl: null })} />);

    expect(screen.getByRole('link', { name: 'commons.wikimedia.org' })).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Petr_Yan.jpg',
    );
  });
});

describe('PhotoCredits', () => {
  it('renders nothing when no fighter has a drawing', () => {
    const { container } = render(<PhotoCredits fighters={[aFighter('Ana Alves')]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('credits the one drawing on the page', () => {
    const { container } = render(<PhotoCredits fighters={[yan]} className="mt-6" />);

    expect(container).toHaveTextContent(
      /^Drawing made with AI from a photo\. Petr Yan: Jane Doe, CC BY 2\.0$/,
    );
    expect(container.firstElementChild).toHaveClass('mt-6');
  });

  it('credits every drawing, and skips a fighter without one', () => {
    const { container } = render(<PhotoCredits fighters={[yan, aFighter('Ana Alves'), song]} />);

    expect(container).toHaveTextContent(
      /^Drawings made with AI from photos\. Petr Yan: Jane Doe, CC BY 2\.0 · Song Yadong: John Roe, Public domain$/,
    );
  });

  it('says how a drawing without a credit was made, and names nobody', () => {
    const photo = aPhoto({ author: null, license: null, licenseUrl: null, sourceUrl: null });
    const ana = { ...aFighter('Ana Alves'), photo };

    const { container, rerender } = render(<PhotoCredits fighters={[ana]} />);
    expect(container).toHaveTextContent(/^Drawing made with AI from a photo\.$/);

    rerender(<PhotoCredits fighters={[ana, yan]} />);
    expect(container).toHaveTextContent(
      /^Drawings made with AI from photos\. Petr Yan: Jane Doe, CC BY 2\.0$/,
    );
  });
});
