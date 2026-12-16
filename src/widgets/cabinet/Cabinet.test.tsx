import { render, screen } from '@testing-library/react';

import { Cabinet } from './Cabinet';

describe('Cabinet', () => {
  it('renders the account invitation, features and actions', () => {
    render(<Cabinet />);

    expect(
      screen.getAllByRole('heading', {
        name: 'Оформи заказ всего в пару кликов из личного кабинета',
      }),
    ).toHaveLength(3);
    expect(screen.getByText(/быстрый повтор заказов по OEM/)).toBeInTheDocument();
    expect(
      screen.getByText(
        'Автоматическое выставление счетов с НДС, отслеживание трек-номеров, история покупок и закрепленный персональный агроинженер.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { name: 'Быстрое оформление' }),
    ).toHaveLength(2);
    expect(
      screen.getAllByRole('heading', { name: 'Персональный менеджер' }),
    ).toHaveLength(2);
    expect(screen.getAllByRole('heading', { name: 'ЭДО и документы' })).toHaveLength(
      2,
    );
    expect(screen.getByText('Пару кликов чтобы найти и купить')).toBeInTheDocument();
    expect(screen.getByText('B2B Портал для хозяйств')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Автоматический расчет скидок, персональные лимиты отсрочки платежа и доступ к актуальным складским остаткам 24/7.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Быстрое оформление и повтор регулярных заказов',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Персональный агроинженер-менеджер' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Мгновенный ЭДО, УПД и акты сверок онлайн',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Войти в личный кабинет' })[0],
    ).toHaveAttribute('href', '/account');
    expect(
      screen.getAllByRole('link', { name: 'Регистрация компании' })[0],
    ).toHaveAttribute('href', '/auth');
  });
});
