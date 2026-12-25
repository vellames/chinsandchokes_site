import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { SurpriseButton } from './surprise-button';

const push = vi.hoisted(() => vi.fn());
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

it('goes to one of the pages, picked by chance', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0.99);
  render(<SurpriseButton hrefs={['/a', '/b', '/c']}>Surprise me</SurpriseButton>);

  await userEvent.click(screen.getByRole('button', { name: 'Surprise me' }));

  expect(push).toHaveBeenCalledWith('/c');
});
