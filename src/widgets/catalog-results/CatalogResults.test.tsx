import { render, screen } from '@testing-library/react';

import { CatalogResults } from './CatalogResults';

describe('CatalogResults', () => {
  it('names the query and the Claas group', () => {
    render(
      <CatalogResults
        group="Claas"
        query="123456"
      />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'Найдено по запросу 123456 в группе Claas',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Показаны 12 популярных товаров Claas. При вводе OEM-номера список автоматически фильтруется в реальном времени.',
      ),
    ).toBeInTheDocument();
  });

  it('uses the John Deere group and skips an empty query', () => {
    render(
      <CatalogResults
        group="John Deere"
        query=""
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Найдено в группе John Deere' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/популярных товаров John Deere/)).toBeInTheDocument();
  });
});
