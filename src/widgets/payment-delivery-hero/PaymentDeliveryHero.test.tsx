import { render, screen, within } from '@testing-library/react';

import { PaymentDeliveryHero } from './PaymentDeliveryHero';

describe('PaymentDeliveryHero', () => {
  it('renders the page title and the main conditions', () => {
    render(<PaymentDeliveryHero />);

    const breadcrumb = screen.getByRole('navigation', { name: 'Хлебные крошки' });

    expect(
      within(breadcrumb).getByRole('link', { name: 'Главная' }),
    ).toHaveAttribute('href', '/');
    expect(within(breadcrumb).getByText('Оплата и доставка')).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByRole('heading', { name: 'Оплата и доставка' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Безнал с НДС 22%')).toBeInTheDocument();
    expect(screen.getByText('Бесплатно до терминала и ПВЗ')).toBeInTheDocument();
    expect(screen.getByText('Склад в Белгороде')).toBeInTheDocument();
  });
});
