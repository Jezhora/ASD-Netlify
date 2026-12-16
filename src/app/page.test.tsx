import { render, screen } from '@testing-library/react';

import HomePage from './page';

describe('HomePage', () => {
  it('renders the title', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Claas John Deere' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { name: 'Популярные товары' }),
    ).toHaveLength(3);
    expect(
      screen.getByRole('heading', {
        name: 'Позвоните или напишите специалистам',
      }),
    ).toBeInTheDocument();
  });
});
