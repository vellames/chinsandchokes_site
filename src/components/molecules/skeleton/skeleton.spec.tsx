import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  ChipBones,
  FactBones,
  FightCardBones,
  HeadBones,
  RowBones,
  Skeleton,
  TitleBones,
} from './skeleton';

const count = (container: HTMLElement, part: string) =>
  container.querySelectorAll(`[data-bone="${part}"]`).length;

describe('Skeleton', () => {
  it('tells assistive technology the page is loading', () => {
    render(<Skeleton>…</Skeleton>);

    expect(screen.getByRole('status', { name: 'Loading' })).toHaveAttribute('aria-busy', 'true');
  });

  it('says what is loading when it is only a part of the page', () => {
    render(<Skeleton label="Loading fights">…</Skeleton>);

    expect(screen.getByRole('status', { name: 'Loading fights' })).toBeInTheDocument();
  });
});

describe('HeadBones', () => {
  it('holds the place of the title alone', () => {
    const { container } = render(<HeadBones />);

    expect(count(container, 'title')).toBe(1);
    expect(count(container, 'crumb')).toBe(0);
    expect(count(container, 'line')).toBe(0);
  });

  it('adds the way back and the lines under the title', () => {
    const { container } = render(<HeadBones crumb lines={2} />);

    expect(count(container, 'crumb')).toBe(1);
    expect(count(container, 'line')).toBe(2);
  });
});

describe('TitleBones', () => {
  it('holds the place of a section title, with its note when there is one', () => {
    const { container } = render(<TitleBones note />);

    expect(count(container, 'title')).toBe(1);
    expect(count(container, 'line')).toBe(1);
    expect(count(render(<TitleBones />).container, 'line')).toBe(0);
  });
});

describe('ChipBones', () => {
  it('draws one block per chip', () => {
    const { container } = render(<ChipBones count={4} />);

    expect(count(container, 'chip')).toBe(4);
  });

  it('draws wider blocks for long names', () => {
    const { container } = render(<ChipBones count={1} wide />);

    expect(container.querySelector('[data-bone="chip"]')).toHaveClass('w-40');
  });
});

describe('FactBones', () => {
  it('draws one cell per number', () => {
    const { container } = render(<FactBones count={3} />);

    expect(count(container, 'fact')).toBe(3);
  });
});

describe('RowBones', () => {
  it('draws a ruled table with one line per row', () => {
    const { container } = render(<RowBones rows={5} />);

    expect(container.firstElementChild).toHaveClass('card');
    expect(count(container, 'row')).toBe(5);
    expect(count(container, 'thumb')).toBe(5);
    expect(count(container, 'head')).toBe(0);
  });

  it('can have two columns, a header and rows with no drawing', () => {
    const { container } = render(<RowBones rows={4} columns={2} head thumb={false} />);

    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
    expect(count(container, 'head')).toBe(1);
    expect(count(container, 'thumb')).toBe(0);
  });
});

describe('FightCardBones', () => {
  it('draws one card per fight, with a line for each fighter', () => {
    const { container } = render(<FightCardBones count={3} />);

    expect(count(container, 'fight')).toBe(3);
    expect(count(container, 'thumb')).toBe(6);
  });
});
