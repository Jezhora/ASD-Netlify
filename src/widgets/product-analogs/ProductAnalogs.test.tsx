import { render, screen } from '@testing-library/react';

import { ProductAnalogs } from './ProductAnalogs';

describe('ProductAnalogs', () => {
  it('renders the analog cards and links each one to its product page', () => {
    render(<ProductAnalogs />);

    expect(screen.getByText('Альтернативные варианты')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Аналоги и кросс-номера, подходящие к вашей технике',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('8 200 ₽')).toHaveLength(2);
    expect(screen.getAllByText('В наличии: 22 шт')).toHaveLength(2);
    const detailsLinks = screen.getAllByRole('link', { name: 'Подробнее' });

    expect(detailsLinks).toHaveLength(6);
    expect(detailsLinks[0]).toHaveAttribute('href', '/product/0006789120');
  });
});
