import { render, screen } from '@testing-library/react';

import { CatalogProducts } from './CatalogProducts';

describe('CatalogProducts', () => {
  it('renders the Claas grid with a price and an on-request card', () => {
    render(
      <CatalogProducts
        brand="claas"
        query=""
      />,
    );

    expect(screen.getAllByRole('article')).toHaveLength(12);
    expect(screen.getByText('142 000 ₽')).toBeInTheDocument();
    expect(screen.getByText('OEM: 0001472530')).toBeInTheDocument();
    expect(screen.getByText('По запросу')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Узнать цену' })).toHaveAttribute(
      'href',
      '/catalog/claas?oem=0006429100',
    );
    expect(screen.getAllByRole('link', { name: 'Подробнее' })[0]).toHaveAttribute(
      'href',
      '/product/0001472530',
    );
    expect(screen.getAllByRole('link', { name: 'Подробнее' })).toHaveLength(11);
  });

  it('keeps only the product whose OEM matches the query', () => {
    render(
      <CatalogProducts
        brand="claas"
        query="0006102140"
      />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'Сегмент косы жатки с насечкой Hardox',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('ЦЕНА ЗА ШТ.')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('renders John Deere products on the same card', () => {
    render(
      <CatalogProducts
        brand="john-deere"
        query=""
      />,
    );

    expect(screen.getByText('Фильтр масляный двигателя')).toBeInTheDocument();
    expect(
      screen.queryByText('Насос аксиально-поршневой гидростатики'),
    ).not.toBeInTheDocument();
  });
});
