import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ProductDetails } from './ProductDetails';
import { toProductDetails } from './config/content';

describe('ProductDetails', () => {
  it('changes the quantity', async () => {
    const user = userEvent.setup();
    const product = toProductDetails({
      id: 'axial-pump',
      brand: 'claas',
      oem: '0001472530',
      title: 'Насос аксиально-поршневой гидростатики',
      origin: 'Германия',
      imageSrc: '/catalog/image_1.jpg',
      availability: 'stock',
      stockCount: 4,
      offer: { kind: 'price', caption: 'vat', amount: '142 000 ₽' },
    });

    render(<ProductDetails product={product} />);

    expect(screen.getByText('1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Увеличить количество' }));

    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
