import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Bone } from './bone';

describe('Bone', () => {
  it('is a block with the size it is given, hidden from assistive technology', () => {
    const { container } = render(<Bone className="h-6 w-24" />);

    const bone = container.firstElementChild;
    expect(bone).toHaveClass('h-6', 'w-24');
    expect(bone).toHaveAttribute('aria-hidden', 'true');
    expect(bone).toBeEmptyDOMElement();
  });
});
