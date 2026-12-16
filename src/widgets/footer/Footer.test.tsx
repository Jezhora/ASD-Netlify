import { render, screen } from '@testing-library/react';

import { Footer } from './Footer';

describe('Footer', () => {
  it('renders the wide footer and the tablet footer', () => {
    render(<Footer />);

    expect(screen.getAllByRole('link', { name: 'ACA' })).toHaveLength(3);
    expect(
      screen.getByText(
        'Надежный поставщик оригинальных и аналоговых запчастей для Claas и John Deere.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Запчасти Claas' })[0],
    ).toHaveAttribute('href', '/catalog/claas');
    expect(
      screen.getByRole('link', { name: 'Условия доставки и оплаты' }),
    ).toHaveAttribute('href', '/delivery');
    expect(
      screen.getByRole('link', { name: 'Оптовым покупателям и агрохолдингам' }),
    ).toHaveAttribute('href', '/wholesale');
    expect(
      screen.getByText('г. Москва, ул. Промышленная, д. 15'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: '+7 (800) 555-01-99' })[0],
    ).toHaveAttribute('href', 'tel:+78005550199');
    expect(screen.getByRole('link', { name: 'info@asdagro.ru' })).toHaveAttribute(
      'href',
      'mailto:info@asdagro.ru',
    );
    expect(
      screen.getByText(
        '© 2024 АСД Агроспецдеталь. Все права защищены. Поставки запчастей по России.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'АСД (Агроспецдеталь) — оптово-розничные поставки оригинальных и аналоговых запчастей для высокопроизводительной агротехники.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'OEM Quality Spare Parts' }),
    ).toHaveAttribute('href', '/oem');
    expect(
      screen.getByRole('link', { name: 'Двигатели и гидравлика' }),
    ).toHaveAttribute('href', '/catalog/engines');
    expect(
      screen.getByRole('link', { name: 'Расходные материалы' }),
    ).toHaveAttribute('href', '/catalog/consumables');
    expect(screen.getByRole('link', { name: 'Жатки и навеска' })).toHaveAttribute(
      'href',
      '/catalog/attachments',
    );
    expect(screen.getByRole('link', { name: 'Условия доставки' })).toHaveAttribute(
      'href',
      '/delivery',
    );
    expect(screen.getByRole('link', { name: 'Гарантия и возврат' })).toHaveAttribute(
      'href',
      '/warranty',
    );
    expect(screen.getByRole('link', { name: 'Оптовым клиентам' })).toHaveAttribute(
      'href',
      '/wholesale',
    );
    expect(screen.getByRole('link', { name: 'ЭДО и сертификаты' })).toHaveAttribute(
      'href',
      '/documents',
    );
    expect(screen.getByText('Бесплатная горячая линия:')).toBeInTheDocument();
    expect(screen.getByText('Отдел снабжения:')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'order@asd-agro.ru' })).toHaveAttribute(
      'href',
      'mailto:order@asd-agro.ru',
    );
    expect(screen.getByText('Склад работает 24/7')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Пользовательское соглашение' }),
    ).toHaveAttribute('href', '/terms');
    expect(
      screen.getAllByText(
        '© 2024 Агроспецдеталь (АСД). OEM Quality Spare Parts. Все права защищены.',
      ),
    ).toHaveLength(2);
    expect(
      screen.getByText(
        'АСД (Агроспецдеталь) — оптовые и розничные поставки оригинальных и аналоговых запчастей OEM качества для европейской и американской сельхозтехники.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '8 (800) 550-42-18' })).toHaveAttribute(
      'href',
      'tel:+78005504218',
    );
    expect(screen.getByRole('link', { name: 'info@asdspec.ru' })).toHaveAttribute(
      'href',
      'mailto:info@asdspec.ru',
    );
    expect(screen.getByText('Пн–Сб: 08:00 – 19:00 (МСК)')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveAttribute(
      'href',
      '/terms',
    );
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy',
    );
    expect(screen.getByRole('link', { name: 'Shipping & Returns' })).toHaveAttribute(
      'href',
      '/shipping',
    );
    expect(screen.getByRole('link', { name: 'Wholesale Portal' })).toHaveAttribute(
      'href',
      '/wholesale',
    );
    expect(screen.getByRole('link', { name: 'Contact Support' })).toHaveAttribute(
      'href',
      '/contacts',
    );
  });
});
