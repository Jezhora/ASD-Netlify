import { render, screen } from '@testing-library/react';

import { CatalogBrandBar } from './CatalogBrandBar';

describe('CatalogBrandBar', () => {
  it('marks Claas as the active catalog', () => {
    render(<CatalogBrandBar activeId="claas" />);

    expect(
      screen.getByRole('link', { name: 'Каталог Claas (Активен)' }),
    ).toHaveAttribute('href', '/catalog/claas');
    expect(
      screen.getByRole('link', { name: 'Каталог Claas (Активен)' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Каталог John Deere' })).toHaveAttribute(
      'href',
      '/catalog/john-deere',
    );
    expect(screen.getByText('Показаны 12 актуальных позиций')).toBeInTheDocument();
  });

  it('marks John Deere as the active catalog', () => {
    render(<CatalogBrandBar activeId="john-deere" />);

    expect(
      screen.getByRole('link', { name: 'Каталог John Deere (Активен)' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Каталог Claas' })).not.toHaveAttribute(
      'aria-current',
    );
  });
});
