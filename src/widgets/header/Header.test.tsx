import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Header } from './Header';

describe('Header', () => {
  it('renders the brand, navigation and account link', () => {
    render(<Header />);

    expect(screen.getByRole('link', { name: 'ACA' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(screen.getByRole('link', { name: 'Оплата и доставка' })).toHaveAttribute(
      'href',
      '/delivery',
    );
    expect(screen.getByRole('link', { name: 'Контакты' })).toHaveAttribute(
      'href',
      '/contacts',
    );
    expect(
      screen.getByRole('link', { name: 'Онлайн заказ / Кабинет' }),
    ).toHaveAttribute('href', '/account');
    expect(screen.getByRole('link', { name: 'Кабинет' })).toHaveAttribute(
      'href',
      '/account',
    );
    expect(screen.getByRole('link', { name: 'Корзина' })).toHaveAttribute(
      'href',
      '/cart',
    );
    expect(screen.getByRole('button', { name: 'Открыть меню' })).toBeInTheDocument();
  });

  it('opens the burger menu and closes it from outside', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Header />
        <main>Страница</main>
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Открыть меню' }));

    expect(screen.getByRole('button', { name: 'Закрыть меню' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Каталог запчастей' })).toHaveLength(
      2,
    );

    await user.click(screen.getByRole('button', { name: 'Закрыть меню' }));

    expect(screen.getByRole('button', { name: 'Открыть меню' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Каталог запчастей' })).toHaveLength(
      1,
    );

    await user.click(screen.getByRole('button', { name: 'Открыть меню' }));
    await user.click(screen.getByText('Страница'));

    expect(screen.getByRole('button', { name: 'Открыть меню' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Каталог запчастей' })).toHaveLength(
      1,
    );
  });
});
