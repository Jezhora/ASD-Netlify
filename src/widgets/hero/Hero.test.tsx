import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { Hero } from './Hero';

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

describe('Hero', () => {
  it('renders the offer, search and highlights', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', { name: 'Claas John Deere' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Запасные части для Claas John Deere',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Запасные части Claas & John Deere' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Оригинальные и аналоговые запчасти')).toHaveLength(
      3,
    );
    expect(screen.getByText('Прямые поставки в сжатые сроки.')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Прямые поставки в сжатые сроки с гарантией заводского регламента качества для бесперебойной полевой работы.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Прямые поставки от производителей в сжатые сроки для комбайнов и тракторов.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('Запасные части для')).toBeInTheDocument();
    expect(screen.getAllByRole('textbox', { name: 'OEM номер' })).toHaveLength(2);
    expect(
      screen.getByRole('textbox', { name: 'Поиск по OEM или названию детали' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Найти запчасть' })).toHaveLength(
      3,
    );
    expect(screen.getAllByText('Более 45,000 в наличии')).toHaveLength(2);
    expect(screen.getByText('45 000+ на складе')).toBeInTheDocument();
    expect(screen.getAllByText('Доставка по регионам')).toHaveLength(3);
    expect(screen.getAllByText('Помощь в подборе')).toHaveLength(3);
    expect(
      screen.getByRole('button', { name: 'Прокрутить вниз' }),
    ).toBeInTheDocument();
  });

  it('opens the catalog with the entered OEM number', async () => {
    const user = userEvent.setup();

    render(<Hero />);

    await user.type(
      screen.getAllByRole('textbox', { name: 'OEM номер' })[0],
      'RE504836',
    );
    await user.click(screen.getAllByRole('button', { name: 'Найти запчасть' })[0]);

    expect(push).toHaveBeenCalledWith('/catalog?oem=RE504836');
  });

  it('opens the catalog from the mobile search', async () => {
    const user = userEvent.setup();

    render(<Hero />);

    await user.type(
      screen.getByRole('textbox', { name: 'Поиск по OEM или названию детали' }),
      '0000755860',
    );
    await user.click(screen.getAllByRole('button', { name: 'Найти запчасть' })[2]);

    expect(push).toHaveBeenCalledWith('/catalog?oem=0000755860');
  });
});
