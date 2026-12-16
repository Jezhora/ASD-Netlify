import { PAGES } from '@/shared/config/pages-url.config';

import type { Product, ProductBrand } from '@/entities/product';

export const catalogProductLabels = {
  details: 'Подробнее',
  requestPrice: 'Узнать цену',
  empty: 'По этому OEM ничего не найдено',
} as const;

const catalogProductPaths = {
  claas: PAGES.CLAAS,
  'john-deere': PAGES.JOHN_DEERE,
} as const satisfies Record<ProductBrand, string>;

export function catalogProductHref(brand: ProductBrand, oem: string) {
  return `${catalogProductPaths[brand]}?oem=${oem}`;
}

const claasProducts = [
  {
    id: 'axial-pump',
    brand: 'claas',
    oem: '0001472530',
    title: 'Насос аксиально-поршневой гидростатики',
    origin: 'Германия',
    imageSrc: '/catalog/image_1.jpg',
    availability: 'stock',
    stockCount: 4,
    offer: { kind: 'price', caption: 'vat', amount: '142 000 ₽' },
  },
  {
    id: 'vario-knife',
    brand: 'claas',
    oem: '0006789120',
    title: 'Нож жатки усиленный Vario 1050',
    origin: 'Германия',
    imageSrc: '/catalog/image_2.jpg',
    availability: 'stock',
    stockCount: 24,
    offer: { kind: 'price', caption: 'vat', amount: '18 500 ₽' },
  },
  {
    id: 'optibelt',
    brand: 'claas',
    oem: '0006543210',
    title: 'Ремень многоручьевой привода барабана Optibelt',
    origin: 'Optibelt',
    imageSrc: '/catalog/image_3.jpg',
    availability: 'stock',
    stockCount: 22,
    offer: { kind: 'price', caption: 'vat', amount: '32 400 ₽' },
  },
  {
    id: 'lexion-beater',
    brand: 'claas',
    oem: '0007351120',
    title: 'Бич барабана левый/правый комплект Lexion',
    origin: 'Германия',
    imageSrc: '/catalog/image_4.jpg',
    availability: 'stock',
    stockCount: 8,
    offer: { kind: 'price', caption: 'vat', amount: '47 900 ₽' },
  },
  {
    id: 'schumacher-gearbox',
    brand: 'claas',
    oem: '0006429100',
    title: 'Редуктор привода косы Schumacher',
    origin: 'Schumacher',
    imageSrc: '/catalog/image_5.jpg',
    availability: 'order',
    stockCount: 0,
    offer: { kind: 'request' },
  },
  {
    id: 'shaft-sensor',
    brand: 'claas',
    oem: '0008138240',
    title: 'Датчик оборотов вала индуктивный',
    origin: 'Германия',
    imageSrc: '/catalog/image_6.jpg',
    availability: 'stock',
    stockCount: 16,
    offer: { kind: 'price', caption: 'vat', amount: '9 800 ₽' },
  },
  {
    id: 'hydraulic-filter',
    brand: 'claas',
    oem: '0006764500',
    title: 'Фильтр гидравлический напорный Claas',
    origin: 'OEM Claas',
    imageSrc: '/catalog/image_7.jpg',
    availability: 'stock',
    stockCount: 36,
    offer: { kind: 'price', caption: 'vat', amount: '7 400 ₽' },
  },
  {
    id: 'hardox-segment',
    brand: 'claas',
    oem: '0006102140',
    title: 'Сегмент косы жатки с насечкой Hardox',
    origin: 'Hardox',
    imageSrc: '/catalog/image_8.jpg',
    availability: 'stock',
    stockCount: 120,
    offer: { kind: 'price', caption: 'unit', amount: '420 ₽' },
  },
  {
    id: 'variator-bearing',
    brand: 'claas',
    oem: '0002357899',
    title: 'Подшипник шкива вариатора усиленный',
    origin: 'SKF / Claas',
    imageSrc: '/catalog/image_9.jpg',
    availability: 'stock',
    stockCount: 14,
    offer: { kind: 'price', caption: 'vat', amount: '12 300 ₽' },
  },
  {
    id: 'elevator-chain',
    brand: 'claas',
    oem: '0005432190',
    title: 'Цепь элеватора зернового со скребками',
    origin: 'Германия',
    imageSrc: '/catalog/image_10.jpg',
    availability: 'stock',
    stockCount: 9,
    offer: { kind: 'price', caption: 'vat', amount: '54 000 ₽' },
  },
  {
    id: 'hydraulic-valve',
    brand: 'claas',
    oem: '0007823410',
    title: 'Клапан гидравлический электромагнитный',
    origin: 'Германия',
    imageSrc: '/catalog/image_11.jpg',
    availability: 'stock',
    stockCount: 11,
    offer: { kind: 'price', caption: 'vat', amount: '28 700 ₽' },
  },
  {
    id: 'feeder-sprocket',
    brand: 'claas',
    oem: '0001994520',
    title: 'Звездочка натяжная привода наклонной камеры',
    origin: 'Германия',
    imageSrc: '/catalog/image_12.jpg',
    availability: 'stock',
    stockCount: 6,
    offer: { kind: 'price', caption: 'vat', amount: '16 200 ₽' },
  },
] as const satisfies readonly Product[];

const johnDeereProducts = [
  {
    id: 'oil-filter',
    brand: 'john-deere',
    oem: 'RE504836',
    title: 'Фильтр масляный двигателя',
    origin: 'США',
    imageSrc: '/popularProduct/image1.jpg',
    availability: 'stock',
    stockCount: 32,
    offer: { kind: 'price', caption: 'vat', amount: '4 850 ₽' },
  },
  {
    id: 'turbo',
    brand: 'john-deere',
    oem: 'SE501672',
    title: 'Турбокомпрессор PowerTech',
    origin: 'США',
    imageSrc: '/popularProduct/image3.jpg',
    availability: 'stock',
    stockCount: 7,
    offer: { kind: 'price', caption: 'vat', amount: '142 900 ₽' },
  },
  {
    id: 'injector',
    brand: 'john-deere',
    oem: 'RE546784',
    title: 'Форсунка Common Rail',
    origin: 'Япония / США',
    imageSrc: '/popularProduct/image5.jpg',
    availability: 'stock',
    stockCount: 18,
    offer: { kind: 'price', caption: 'vat', amount: '38 500 ₽' },
  },
] as const satisfies readonly Product[];

export const catalogProductsByBrand = {
  claas: claasProducts,
  'john-deere': johnDeereProducts,
} as const satisfies Record<ProductBrand, readonly Product[]>;

export function getCatalogProducts(brand: string) {
  if (brand === 'claas' || brand === 'john-deere') {
    return catalogProductsByBrand[brand];
  }

  return [];
}

export function getAllCatalogProducts() {
  return [...catalogProductsByBrand.claas, ...catalogProductsByBrand['john-deere']];
}

export function findCatalogProduct(oem: string) {
  return getAllCatalogProducts().find((product) => product.oem === oem);
}
