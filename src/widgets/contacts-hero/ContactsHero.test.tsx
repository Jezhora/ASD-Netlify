import { render, screen } from '@testing-library/react';

import { ContactsHero } from './ContactsHero';

describe('ContactsHero', () => {
  it('renders the contacts hero', () => {
    render(<ContactsHero />);

    expect(
      screen.getByRole('navigation', { name: 'Хлебные крошки' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Главная' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(
      screen.getByText('Контакты', { selector: '[aria-current="page"]' }),
    ).toBeInTheDocument();
    expect(screen.getByText('АСД Агроспецдеталь')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Контакты' })).toBeInTheDocument();
    expect(screen.getByText('Пн–Пт, 08:00–20:00')).toBeInTheDocument();
    expect(screen.getByText('Суббота и воскресенье — выходной')).toBeInTheDocument();
    expect(screen.getByText('+7 (929) 003-48-47')).toBeInTheDocument();
  });
});
