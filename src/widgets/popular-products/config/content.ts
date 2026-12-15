import { PAGES } from '@/shared/config/pages-url.config';

import type { Product, ProductMobileStock } from '../model/types';
import type { ProductCardLabels } from '../ui';

export const popularProductsContent = {
  eyebrow: 'Каталог запасных частей',
  title: 'Популярные товары',
  catalogLabel: 'Полный каталог категорий',
  catalogHref: PAGES.CATALOG,
} as const;

export const popularProductLabels = {
  oem: 'OEM',
  stock: 'В наличии',
  country: 'Страна',
  details: 'Подробнее',
} as const satisfies ProductCardLabels;

export const popularProducts = [
  {
    id: 'oil-filter',
    brand: 'john-deere',
    oem: ['RE504836', 'DZ101880'],
    title: 'Фильтр масляный двигателя',
    country: 'США',
    imageSrc: '/popularProduct/image1.jpg',
    tabletOem: 'RE504836',
    description: 'Совместимость: серии 6R, 7R, 8R, комбайны S-series',
    price: '4 850 ₽',
    stockCount: 32,
    mobileTitle: 'Фильтр масляный двигателя PowerTech',
    mobileMeta: 'США / Германия · Оригинал John Deere',
    mobilePrice: '4 850 ₽',
    mobileStock: { kind: 'available', count: 42 },
  },
  {
    id: 'axial-pump',
    brand: 'claas',
    oem: ['0001472530', '0007558600'],
    title: 'Насос аксиально-поршневой',
    country: 'Германия',
    imageSrc: '/popularProduct/image2.jpg',
    tabletOem: '0000755860',
    description: 'Гидравлическая система рабочего контура Lexion 760-780',
    price: '184 200 ₽',
    stockCount: 4,
    mobileTitle: 'Насос аксиально-поршневой гидростатики',
    mobileMeta: 'Германия · Для комбайнов Lexion',
    mobilePrice: '142 000 ₽',
    mobileStock: { kind: 'available', count: 12 },
  },
  {
    id: 'turbo',
    brand: 'john-deere',
    oem: ['SE501672', 'RE535688'],
    title: 'Турбокомпрессор PowerTech',
    country: 'США',
    imageSrc: '/popularProduct/image3.jpg',
    tabletOem: 'SE501672',
    description: 'Для двигателей объемом 9.0L & 13.5L серий PowerTech Plus',
    price: '142 900 ₽',
    stockCount: 7,
    mobileTitle: 'Турбокомпрессор PowerTech 9.0L',
    mobileMeta: 'США · Тракторы 8R / 8SA5R',
    mobilePrice: '215 500 ₽',
    mobileStock: { kind: 'warehouse', place: 'Ростов' },
  },
  {
    id: 'cutter-bar',
    brand: 'claas',
    oem: ['0006762351', '0006762352'],
    title: 'Нож жатки усиленный Vario',
    country: 'Германия',
    imageSrc: '/popularProduct/image4.jpg',
    tabletOem: '0006762351',
    description: 'Жатки Vario 900, 1050, 1200. Износостойкая сталь Boron',
    price: '2 450 ₽',
    stockCount: 140,
    mobileTitle: 'Нож жатки усиленный Vario 1050 / 900',
    mobileMeta: 'Германия · Сталь Hardox',
    mobilePrice: '890 ₽ / сегм.',
    mobileStock: { kind: 'available', count: 120 },
  },
  {
    id: 'injector',
    brand: 'john-deere',
    oem: ['RE546784', 'SE501925'],
    title: 'Форсунка Common Rail',
    country: 'Япония / США',
    imageSrc: '/popularProduct/image5.jpg',
    tabletOem: 'RE546784',
    description: 'Оригинальный узел топливной аппаратуры Denso/JD',
    price: '38 500 ₽',
    stockCount: 18,
    mobileTitle: 'Форсунка топливная Common Rail Denso',
    mobileMeta: 'Япония / США · Топливная система',
    mobilePrice: '38 400 ₽',
    mobileStock: { kind: 'available' },
  },
  {
    id: 'drum-belt',
    brand: 'claas',
    oem: ['0006443580', '0007733491'],
    title: 'Ремень привода барабана',
    country: 'Германия',
    imageSrc: '/popularProduct/image6.jpg',
    tabletOem: '0007733440',
    description: 'Многоручьевой армированный ремень Optibelt/Claas',
    price: '16 300 ₽',
    stockCount: 22,
    mobileTitle: 'Ремень многоручьевой привода барабана',
    mobileMeta: 'Германия (Optibelt) · Tucano / Mega',
    mobilePrice: '19 200 ₽',
    mobileStock: { kind: 'warehouse', place: 'Краснодар' },
    mobileOem: ['0006443580', '0007733441'],
  },
] as const satisfies readonly Product[];

type PopularProduct = (typeof popularProducts)[number];

function popularProductCodes(product: PopularProduct) {
  const codes: string[] = [...product.oem, product.tabletOem];

  if ('mobileOem' in product) {
    codes.push(...product.mobileOem);
  }

  return codes;
}

export function popularProductPageHref(oem: string) {
  return `${PAGES.PRODUCT}/${oem}`;
}

export function getPopularProductOems() {
  return popularProducts.flatMap((product) => popularProductCodes(product));
}

export function findPopularProduct(oem: string) {
  return popularProducts.find((product) =>
    popularProductCodes(product).includes(oem),
  );
}

export const popularProductsTabletContent = {
  eyebrow: 'Складская программа',
  title: popularProductsContent.title,
  catalogLabel: popularProductsContent.catalogLabel,
  catalogHref: popularProductsContent.catalogHref,
  oemPrefix: 'OEM #',
  vatLabel: '/ с НДС',
  stockLabel: popularProductLabels.stock,
  detailsLabel: popularProductLabels.details,
} as const;

export function popularProductStockLabel(count: number) {
  return `${popularProductsTabletContent.stockLabel} (${count} шт)`;
}

export const popularProductsMobileContent = {
  eyebrow: 'Каталог комплектующих',
  title: popularProductsContent.title,
  allLabel: 'Все',
  allHref: popularProductsContent.catalogHref,
  oemLabel: popularProductLabels.oem,
  priceLabel: 'Оптовая цена',
  stockLabel: popularProductLabels.stock,
  warehouseLabel: 'Склад',
  detailsLabel: popularProductLabels.details,
  catalogLabel: 'Полный каталог категорий (45 000+)',
  catalogHref: popularProductsContent.catalogHref,
} as const;

export function popularProductMobileStockLabel(stock: ProductMobileStock) {
  if (stock.kind === 'warehouse') {
    return `${popularProductsMobileContent.warehouseLabel} ${stock.place}`;
  }

  if (stock.count === undefined) {
    return popularProductsMobileContent.stockLabel;
  }

  return `${popularProductsMobileContent.stockLabel}: ${stock.count} шт`;
}

export function popularProductMobileOem(product: Product) {
  return product.mobileOem ?? product.oem;
}
