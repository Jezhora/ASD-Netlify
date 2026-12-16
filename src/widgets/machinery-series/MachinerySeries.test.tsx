import { render, screen } from '@testing-library/react';

import { MachinerySeries } from './MachinerySeries';

describe('MachinerySeries', () => {
  it('renders the supported machinery series', () => {
    render(<MachinerySeries />);

    expect(screen.getByText('Специализация склада')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Поддерживаемые серии техники' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Более 1,200 модификаций в каталоге'),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'CLAAS' })).toBeInTheDocument();
    expect(screen.getAllByText('JOHN DEERE')).toHaveLength(2);
    expect(screen.getByText('NEW HOLLAND & CASE')).toBeInTheDocument();
    expect(screen.getAllByText('LEMKEN & AMAZONE')).toHaveLength(2);
    expect(screen.getByText('Lexion (серии 500-800)')).toBeInTheDocument();
    expect(screen.getByText('Разбрасыватели ZA-TS')).toBeInTheDocument();
    expect(screen.getByText('Совместимость')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Поддерживаемая техника' }),
    ).toBeInTheDocument();
    expect(screen.getByText('CASE & NEW HOLLAND')).toBeInTheDocument();
    expect(screen.getByText('18 500+ деталей')).toBeInTheDocument();
    expect(screen.getByText('24 000+ деталей')).toBeInTheDocument();
    expect(screen.getByText('Поставки под заказ')).toBeInTheDocument();
    expect(screen.getByText('Расходники и рабочие органы')).toBeInTheDocument();
  });
});
