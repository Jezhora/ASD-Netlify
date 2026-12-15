import { PAGES } from '@/shared/config/pages-url.config';

import type { ProductBrand } from '@/entities/product';

export const productAnalogsContent = {
  eyebrow: 'Альтернативные варианты',
  title: 'Аналоги и кросс-номера, подходящие к вашей технике',
  oem: 'OEM:',
  stock: 'В наличии:',
  pieces: 'шт',
  details: 'Подробнее',
} as const;

export const productAnalogs = [
  {
    id: 'lexion-belt',
    brand: 'claas',
    oem: '0006789120',
    title: 'Ремень клиновой приводной\nLexion',
    origin: 'Германия',
    price: '8 200 ₽',
    stockCount: 8,
    imageSrc: '/catalog/image_3.jpg',
  },
  {
    id: 'mega-bearing',
    brand: 'john-deere',
    oem: '0002345610',
    title: 'Подшипник ступицы вала Mega',
    origin: 'США',
    price: '4 500 ₽',
    stockCount: 22,
    imageSrc: '/catalog/image_9.jpg',
  },
  {
    id: 'tucano-filter',
    brand: 'claas',
    oem: '0009876540',
    title: 'Фильтр гидравлический Tucano',
    origin: 'Италия',
    price: '2 100 ₽',
    stockCount: 15,
    imageSrc: '/catalog/image_7.jpg',
  },
] as const satisfies readonly {
  id: string;
  brand: ProductBrand;
  oem: string;
  title: string;
  origin: string;
  price: string;
  stockCount: number;
  imageSrc: string;
}[];

export type ProductAnalog = (typeof productAnalogs)[number];

export function findProductAnalog(oem: string) {
  return productAnalogs.find((item) => item.oem === oem);
}

export function productAnalogHref(oem: string) {
  return `${PAGES.PRODUCT}/${oem}`;
}
