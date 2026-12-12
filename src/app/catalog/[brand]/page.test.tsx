import { render, screen } from '@testing-library/react';

import CatalogBrandPage from './page';

describe('CatalogBrandPage', () => {
  it('renders Claas from the brand param', async () => {
    render(
      await CatalogBrandPage({
        params: Promise.resolve({ brand: 'claas' }),
        searchParams: Promise.resolve({ oem: '123456' }),
      }),
    );

    expect(screen.getByRole('heading', { name: 'CLAAS' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Найдено по запросу 123456 в группе Claas',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Более 35,000 позиций Claas')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Каталог Claas (Активен)' }),
    ).toBeInTheDocument();
  });

  it('renders John Deere from the brand param', async () => {
    render(
      await CatalogBrandPage({
        params: Promise.resolve({ brand: 'john-deere' }),
        searchParams: Promise.resolve({}),
      }),
    );

    expect(screen.getByRole('heading', { name: 'JOHN DEERE' })).toBeInTheDocument();
    expect(screen.getByText('Более 24,000 позиций John Deere')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Найдено в группе John Deere' }),
    ).toBeInTheDocument();
  });
});
