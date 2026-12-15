import { render, screen } from '@testing-library/react';

import { Delivery } from './Delivery';

describe('Delivery', () => {
  it('renders the delivery offer and catalog link', () => {
    render(<Delivery />);

    expect(
      screen.getAllByRole('heading', { name: /Бесплатная доставка по всей России/ }),
    ).toHaveLength(3);
    expect(screen.getByText('Логистическая сеть АСД')).toBeInTheDocument();
    expect(
      screen.getByText('Собственный автопарк и экспресс-отправка'),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Собственный автопарк')).toHaveLength(2);
    expect(screen.getByText('От 24 часов в хозяйство')).toBeInTheDocument();
    expect(screen.getByText('0 ₽')).toBeInTheDocument();
    expect(screen.getByText('24/7')).toBeInTheDocument();
    expect(screen.getByText('При заказе от 50 тыс. ₽')).toBeInTheDocument();
    expect(screen.getByText('От 24 часов прямо в хозяйство')).toBeInTheDocument();
    expect(screen.getByText('От 24 часов')).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Перейти в каталог запчастей' })[0],
    ).toHaveAttribute('href', '/catalog/claas');
  });
});
