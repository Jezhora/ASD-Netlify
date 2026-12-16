import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { CatalogHero } from './CatalogHero';
import { catalogBrands } from './config/content';

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/catalog/claas',
  useSearchParams: () => new URLSearchParams(),
}));

describe('CatalogHero', () => {
  it('renders the catalog search from the passed brand', () => {
    render(<CatalogHero content={catalogBrands.claas.hero} />);

    expect(
      screen.getByRole('navigation', { name: 'Хлебные крошки' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Главная' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Каталог запчастей' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(screen.getByText('Claas')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Поиск запчастей в каталоге')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CLAAS' })).toBeInTheDocument();
    expect(
      screen.getByText('Прямые поставки запчастей из Европы.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Большой ассортимент уже в наличии на наших складах.'),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(
        'Введите номер запчасти или OEM (напр. 0001472530)...',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Найти в каталоге' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Более 35,000 позиций Claas')).toBeInTheDocument();
    expect(screen.getByText('Доставка по всей России')).toBeInTheDocument();
    expect(screen.getByText('Подбор по OEM номеру')).toBeInTheDocument();
  });

  it('keeps the OEM number on the brand catalog page', async () => {
    const user = userEvent.setup();

    render(<CatalogHero content={catalogBrands['john-deere'].hero} />);

    expect(screen.getByRole('heading', { name: 'JOHN DEERE' })).toBeInTheDocument();
    expect(screen.getByText('John Deere')).toHaveAttribute('aria-current', 'page');
    expect(
      screen.getByText('Прямые поставки запчастей из Европы и США.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Более 24,000 позиций John Deere')).toBeInTheDocument();

    await user.type(
      screen.getByRole('textbox', { name: 'Номер запчасти или OEM' }),
      'RE504836',
    );
    await user.click(screen.getByRole('button', { name: 'Найти в каталоге' }));

    expect(push).toHaveBeenCalledWith('/catalog/john-deere?oem=RE504836');
  });
});
