import { render, screen } from '@testing-library/react';

import DeliveryPage from './page';

describe('DeliveryPage', () => {
  it('renders payment and delivery conditions', () => {
    render(<DeliveryPage />);

    expect(
      screen.getByRole('heading', { name: 'Оплата и доставка' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Как можно оплатить' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Как получите заказ' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Оплата' })).toHaveAttribute(
      'href',
      '#payment',
    );
  });
});
