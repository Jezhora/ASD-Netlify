import { render, screen } from '@testing-library/react';

import { PopularProducts } from './PopularProducts';

describe('PopularProducts', () => {
  it('renders the heading, catalog link and product cards', () => {
    render(<PopularProducts />);

    expect(
      screen.getAllByRole('heading', { name: 'Популярные товары' }),
    ).toHaveLength(3);
    expect(screen.getByText('Каталог запасных частей')).toBeInTheDocument();
    expect(screen.getByText('Складская программа')).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Полный каталог категорий' })[0],
    ).toHaveAttribute('href', '/catalog');
    expect(screen.getByText('Фильтр масляный двигателя')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Фильтр масляный двигателя John Deere' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('4 850 ₽')).toHaveLength(2);
    expect(screen.getByText('Каталог комплектующих')).toBeInTheDocument();
    expect(screen.getByText('В наличии: 42 шт')).toBeInTheDocument();
    expect(screen.getByText('Склад Ростов')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Фильтр масляный двигателя PowerTech' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Все' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(screen.getByText('В наличии (32 шт)')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Фильтр масляный двигателя' }),
    ).toHaveAttribute('src', expect.stringContaining('image1.jpg'));
    expect(
      screen.getByRole('img', { name: 'Ремень привода барабана' }),
    ).toHaveAttribute('src', expect.stringContaining('image6.jpg'));
    expect(screen.getByText('Ремень привода барабана')).toBeInTheDocument();
    expect(screen.getAllByText('В наличии')).toHaveLength(7);
    expect(
      screen
        .getAllByRole('link', { name: 'Подробнее' })
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/product/RE504836',
      '/product/0001472530',
      '/product/SE501672',
      '/product/0006762351',
      '/product/RE546784',
      '/product/0006443580',
      '/product/RE504836',
      '/product/0000755860',
      '/product/SE501672',
      '/product/0006762351',
      '/product/RE546784',
      '/product/0007733440',
      '/product/RE504836',
      '/product/0001472530',
      '/product/SE501672',
      '/product/0006762351',
      '/product/RE546784',
      '/product/0006443580',
    ]);
  });
});
