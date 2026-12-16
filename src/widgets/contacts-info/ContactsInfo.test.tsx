import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ContactsInfo } from './ContactsInfo';

describe('ContactsInfo', () => {
  it('renders channels, requisites and the message form', () => {
    render(<ContactsInfo />);

    expect(
      screen.getByRole('heading', { name: 'Как с нами связаться' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Телефон/ })).toHaveAttribute(
      'href',
      'tel:+79290034847',
    );
    expect(screen.getByRole('link', { name: /Почта/ })).toHaveAttribute(
      'href',
      'mailto:asdparts@mail.ru',
    );
    expect(screen.getByText('Кайдалов Ю.Ю.')).toBeInTheDocument();
    expect(
      screen.getByText('Общество с ограниченной ответственностью «АгроСпецДеталь»'),
    ).toBeInTheDocument();
    expect(screen.getByText('3100044487')).toBeInTheDocument();
    expect(screen.getByText('044525104')).toBeInTheDocument();
    expect(screen.getByText('40702810720000201706')).toBeInTheDocument();
    expect(screen.getByText('ООО «Банк Точка»')).toBeInTheDocument();
    expect(screen.getByText(/ул\. Победы, д\. 69А, кв\. 212/)).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Телефон' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Сообщение' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Отправить сообщение' }),
    ).toBeInTheDocument();
  });

  it('keeps the message on the page', async () => {
    const user = userEvent.setup();

    render(<ContactsInfo />);

    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'farm@mail.ru');
    await user.type(
      screen.getByRole('textbox', { name: 'Телефон' }),
      '+79390000000',
    );
    await user.type(
      screen.getByRole('textbox', { name: 'Сообщение' }),
      'Нужен фильтр на Lexion',
    );
    await user.click(screen.getByRole('button', { name: 'Отправить сообщение' }));

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveValue(
      'farm@mail.ru',
    );
    expect(screen.getByRole('textbox', { name: 'Сообщение' })).toHaveValue(
      'Нужен фильтр на Lexion',
    );
  });
});
