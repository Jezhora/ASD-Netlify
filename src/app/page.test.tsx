import { render, screen } from '@testing-library/react';

import HomePage from './page';

describe('HomePage', () => {
  it('renders the title', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Claas John Deere' }),
    ).toBeInTheDocument();
  });
});
