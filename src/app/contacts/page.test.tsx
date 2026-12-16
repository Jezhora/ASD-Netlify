import { render, screen } from '@testing-library/react';

import ContactsPage from './page';

describe('ContactsPage', () => {
  it('renders the contacts hero and the company details', () => {
    render(<ContactsPage />);

    expect(screen.getByRole('heading', { name: 'Контакты' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Как с нами связаться' }),
    ).toBeInTheDocument();
    expect(screen.getByText('asdparts@mail.ru')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Отправить сообщение' }),
    ).toBeInTheDocument();
  });
});
