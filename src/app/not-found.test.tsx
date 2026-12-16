import { render, screen } from '@testing-library/react';

import NotFound from './not-found';

describe('NotFound', () => {
  it('renders the agricultural 404 page', () => {
    render(<NotFound />);

    expect(
      screen.getByRole('heading', { name: 'Эта делянка пустует' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
