import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { CatalogChrome } from './CatalogChrome';

const segment = vi.hoisted(() => ({ value: 'claas' as string | null }));

vi.mock('next/navigation', () => ({
  useSelectedLayoutSegment: () => segment.value,
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/catalog/claas',
  useSearchParams: () => new URLSearchParams(),
}));

describe('CatalogChrome', () => {
  it('renders the Claas hero and the active brand switch', () => {
    segment.value = 'claas';

    render(<CatalogChrome />);

    expect(screen.getByRole('heading', { name: 'CLAAS' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Каталог Claas (Активен)' }),
    ).toBeInTheDocument();
  });

  it('renders the John Deere hero from the active segment', () => {
    segment.value = 'john-deere';

    render(<CatalogChrome />);

    expect(screen.getByRole('heading', { name: 'JOHN DEERE' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Каталог John Deere (Активен)' }),
    ).toBeInTheDocument();
  });
});
