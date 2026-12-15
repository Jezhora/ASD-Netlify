import { render, screen } from '@testing-library/react';

import ProductPage from './page';

describe('ProductPage', () => {
  it('renders the gear product', async () => {
    render(
      await ProductPage({
        params: Promise.resolve({ oem: '0001472530' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Насос аксиально-поршневой гидростатики',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('142 000 ₽')).toBeInTheDocument();
    expect(screen.getByText('В наличии: 4 шт')).toBeInTheDocument();
    expect(screen.getByText('CLAAS OEM')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'В корзину' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Главная' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(screen.getByRole('link', { name: 'Claas' })).toHaveAttribute(
      'href',
      '/catalog/claas',
    );
  });

  it('renders a popular product that is absent from the catalog', async () => {
    render(
      await ProductPage({
        params: Promise.resolve({ oem: '0006762351' }),
      }),
    );

    expect(
      screen.getByRole('heading', { name: 'Нож жатки усиленный Vario' }),
    ).toBeInTheDocument();
    expect(screen.getByText('2 450 ₽')).toBeInTheDocument();
  });

  it('renders the popular product for the tablet OEM', async () => {
    render(
      await ProductPage({
        params: Promise.resolve({ oem: '0000755860' }),
      }),
    );

    expect(
      screen.getByRole('heading', { name: 'Насос аксиально-поршневой' }),
    ).toBeInTheDocument();
    expect(screen.getByText('184 200 ₽')).toBeInTheDocument();
  });

  it('renders an analog that is absent from the catalog', async () => {
    render(
      await ProductPage({
        params: Promise.resolve({ oem: '0002345610' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Подшипник ступицы вала Mega',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('4 500 ₽').length).toBeGreaterThan(0);
  });
});
