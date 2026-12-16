import { render, screen } from '@testing-library/react';

import CatalogBrandPage from './page';

describe('CatalogBrandPage', () => {
  it('renders Claas results from the brand param', async () => {
    render(
      await CatalogBrandPage({
        params: Promise.resolve({ brand: 'claas' }),
        searchParams: Promise.resolve({ oem: '123456' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Найдено по запросу 123456 в группе Claas',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('По этому OEM ничего не найдено')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'CLAAS' })).not.toBeInTheDocument();
  });

  it('renders John Deere results from the brand param', async () => {
    render(
      await CatalogBrandPage({
        params: Promise.resolve({ brand: 'john-deere' }),
        searchParams: Promise.resolve({}),
      }),
    );

    expect(
      screen.getByRole('heading', { name: 'Найдено в группе John Deere' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Фильтр масляный двигателя')).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'JOHN DEERE' }),
    ).not.toBeInTheDocument();
  });
});
