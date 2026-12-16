import { render, screen } from '@testing-library/react';

import { PaymentDelivery } from './PaymentDelivery';

describe('PaymentDelivery', () => {
  it('explains payment, delivery, the order steps and how to reach a manager', () => {
    render(<PaymentDelivery />);

    expect(
      screen.getByRole('heading', { name: 'Как можно оплатить' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Безналичный расчёт с НДС 22%')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Оплата без НДС возможна, если для этого есть законные основания.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Как получите заказ' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Бесплатно до терминала или ПВЗ')).toBeInTheDocument();
    expect(screen.getByText('Самовывоз в Белгороде')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Как проходит заказ' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Принимаем заявку')).toBeInTheDocument();
    expect(screen.getByText('Сопровождаем до получения')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '+7 (929) 003-48-47' })).toHaveAttribute(
      'href',
      'tel:+79290034847',
    );
    expect(screen.getByRole('link', { name: 'asdparts@mail.ru' })).toHaveAttribute(
      'href',
      'mailto:asdparts@mail.ru',
    );
    expect(
      screen.getByRole('link', { name: 'Контакты и реквизиты' }),
    ).toHaveAttribute('href', '/contacts');
  });
});
