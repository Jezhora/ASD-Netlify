import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { Header } from './Header';

const pathname = vi.hoisted(() => ({ value: '/' }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => pathname.value,
  useSearchParams: () => new URLSearchParams(),
}));

describe('Header', () => {
  it('renders the brand, navigation and account link', () => {
    pathname.value = '/';
    render(<Header />);

    expect(screen.getByRole('link', { name: 'ACA' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'href',
      '/catalog/claas',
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

  it('marks the catalog link on a catalog page', () => {
    pathname.value = '/catalog/john-deere';

    render(<Header />);

    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveClass(
      'text-appSecondary',
      'font-semibold',
      'underline',
      'decoration-2',
      'decoration-current',
      'duration-200',
    );
    expect(screen.getByRole('link', { name: 'Контакты' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('opens the burger menu and closes it from outside', async () => {
    pathname.value = '/';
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
