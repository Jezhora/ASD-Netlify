import { PAGES } from '@/shared/config/pages-url.config';

export type CatalogHeroCrumb = {
  id: string;
  label: string;
  href?: string;
};

export type CatalogHeroHighlightId = 'stock' | 'delivery' | 'oem';

export type CatalogHeroHighlightItem = {
  id: CatalogHeroHighlightId;
  label: string;
};

export type CatalogHeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  note: string;
  searchPlaceholder: string;
  searchLabel: string;
  searchFieldLabel: string;
  searchPath: string;
  imageSrc: string;
  breadcrumbs: readonly CatalogHeroCrumb[];
  highlights: readonly CatalogHeroHighlightItem[];
};

type CatalogBrandPage = {
  metadata: {
    title: string;
    description: string;
  };
  group: string;
  hero: CatalogHeroContent;
};

const catalogHeroShared = {
  eyebrow: 'Поиск запчастей в каталоге',
  searchLabel: 'Найти в каталоге',
  searchFieldLabel: 'Номер запчасти или OEM',
  deliveryLabel: 'Доставка по всей России',
  oemLabel: 'Подбор по OEM номеру',
  note: 'Большой ассортимент уже в наличии на наших складах.',
} as const;

const catalogBreadcrumbParents = [
  { id: 'home', label: 'Главная', href: PAGES.HOME },
  { id: 'catalog', label: 'Каталог запчастей', href: PAGES.CATALOG },
] as const satisfies readonly CatalogHeroCrumb[];

type CatalogBrandInput = {
  title: string;
  breadcrumb: string;
  subtitle: string;
  stockLabel: string;
  searchExample: string;
  searchPath: string;
  imageSrc: string;
  pageTitle: string;
  pageDescription: string;
};

function createCatalogBrand(brand: CatalogBrandInput): CatalogBrandPage {
  return {
    metadata: {
      title: brand.pageTitle,
      description: brand.pageDescription,
    },
    group: brand.breadcrumb,
    hero: {
      eyebrow: catalogHeroShared.eyebrow,
      title: brand.title,
      subtitle: brand.subtitle,
      note: catalogHeroShared.note,
      searchPlaceholder: `Введите номер запчасти или OEM (напр. ${brand.searchExample})...`,
      searchLabel: catalogHeroShared.searchLabel,
      searchFieldLabel: catalogHeroShared.searchFieldLabel,
      searchPath: brand.searchPath,
      imageSrc: brand.imageSrc,
      breadcrumbs: [
        ...catalogBreadcrumbParents,
        { id: 'brand', label: brand.breadcrumb },
      ],
      highlights: [
        { id: 'stock', label: brand.stockLabel },
        { id: 'delivery', label: catalogHeroShared.deliveryLabel },
        { id: 'oem', label: catalogHeroShared.oemLabel },
      ],
    },
  };
}

export const catalogBrands = {
  claas: createCatalogBrand({
    title: 'CLAAS',
    breadcrumb: 'Claas',
    subtitle: 'Прямые поставки запчастей из Европы.',
    stockLabel: 'Более 35,000 позиций Claas',
    searchExample: '0001472530',
    searchPath: PAGES.CLAAS,
    imageSrc: '/backgrounds/catalogClaas.jpg',
    pageTitle: 'Каталог запчастей Claas',
    pageDescription:
      'Поиск запчастей Claas по номеру и OEM. Прямые поставки запчастей из Европы.',
  }),
  'john-deere': createCatalogBrand({
    title: 'JOHN DEERE',
    breadcrumb: 'John Deere',
    subtitle: 'Прямые поставки запчастей из Европы и США.',
    stockLabel: 'Более 24,000 позиций John Deere',
    searchExample: 'RE504836',
    searchPath: PAGES.JOHN_DEERE,
    imageSrc: '/backgrounds/catalogJohnDeere.jpg',
    pageTitle: 'Каталог запчастей John Deere',
    pageDescription:
      'Поиск запчастей John Deere по номеру и OEM. Прямые поставки запчастей из Европы и США.',
  }),
} as const satisfies Record<string, CatalogBrandPage>;

export type CatalogBrandSlug = keyof typeof catalogBrands;

export function getCatalogBrand(slug: string) {
  if (!isCatalogBrandSlug(slug)) {
    return undefined;
  }

  return catalogBrands[slug];
}

function isCatalogBrandSlug(slug: string): slug is CatalogBrandSlug {
  return Object.hasOwn(catalogBrands, slug);
}
