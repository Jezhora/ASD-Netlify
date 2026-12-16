import { render, screen } from '@testing-library/react';

import { QuickActions } from './QuickActions';

describe('QuickActions', () => {
  it('renders call and catalog actions', () => {
    render(<QuickActions />);

    expect(screen.getByRole('link', { name: 'Позвонить' })).toHaveAttribute(
      'href',
      'tel:+78005504218',
    );
    expect(screen.getByRole('link', { name: 'Подобрать' })).toHaveAttribute(
      'href',
      '/catalog',
    );
  });
});
