import { render, screen } from '@testing-library/react';

import { CatalogAssurance } from './CatalogAssurance';

describe('CatalogAssurance', () => {
  it('renders the three catalog assurances', () => {
    render(<CatalogAssurance />);

    expect(screen.getByText('Качественные запчасти')).toBeInTheDocument();
    expect(screen.getByText('Собственный логистический склад')).toBeInTheDocument();
    expect(screen.getByText('Бесплатная доставка до терминала')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Оригинальные и аналоговые запчасти привезем со склада или под заказ',
      ),
    ).toBeInTheDocument();
  });
});
