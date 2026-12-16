import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SpecialistHelp } from './SpecialistHelp';

describe('SpecialistHelp', () => {
  it('calls the specialist and opens the message form', async () => {
    const user = userEvent.setup();

    render(<SpecialistHelp />);

    expect(
      screen.getByRole('heading', {
        name: 'Позвоните или напишите специалистам',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Позвонить' })).toHaveAttribute(
      'href',
      'tel:+79290034847',
    );

    await user.click(screen.getByRole('button', { name: 'Написать менеджеру' }));

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await user.type(
      screen.getByRole('textbox', { name: 'Телефон' }),
      '+79390000000',
    );
    await user.type(screen.getByRole('textbox', { name: 'Имя' }), 'Иван');
    await user.type(
      screen.getByRole('textbox', { name: 'Сообщение' }),
      'Нужен фильтр на Lexion',
    );
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(screen.getByRole('textbox', { name: 'Телефон' })).toHaveValue(
      '+79390000000',
    );
    expect(screen.getByRole('textbox', { name: 'Имя' })).toHaveValue('Иван');
    expect(screen.getByRole('textbox', { name: 'Сообщение' })).toHaveValue(
      'Нужен фильтр на Lexion',
    );

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
