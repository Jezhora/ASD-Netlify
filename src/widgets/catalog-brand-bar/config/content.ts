import { PAGES } from '@/shared/config/pages-url.config';

export const catalogBrandBarContent = {
  activeSuffix: '(Активен)',
  statusLabel: 'Показаны 12 актуальных позиций',
} as const;

export type CatalogBrandBarItem = {
  id: string;
  href: string;
  label: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
};

export const catalogBrandBarItems = [
  {
    id: 'claas',
    href: PAGES.CLAAS,
    label: 'Каталог Claas',
    logoSrc: '/brands/Claas.png',
    logoWidth: 80,
    logoHeight: 16,
  },
  {
    id: 'john-deere',
    href: PAGES.JOHN_DEERE,
    label: 'Каталог John Deere',
    logoSrc: '/brands/JohnDeere.png',
    logoWidth: 84,
    logoHeight: 16,
  },
] as const satisfies readonly CatalogBrandBarItem[];
