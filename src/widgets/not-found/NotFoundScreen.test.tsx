import { render, screen } from '@testing-library/react';

import { NotFoundScreen } from './NotFoundScreen';

describe('NotFoundScreen', () => {
  it('renders the empty-field page and the ways back', () => {
    render(<NotFoundScreen />);

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Эта делянка пустует' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'href',
      '/catalog/claas',
    );
    expect(screen.getByRole('link', { name: /Откройте каталог/ })).toHaveAttribute(
      'href',
      '/catalog/claas',
    );
    expect(screen.getByRole('link', { name: /Напишите на склад/ })).toHaveAttribute(
      'href',
      '/contacts',
    );
    expect(screen.getByText('Проверьте адрес')).toBeInTheDocument();
  });
});
