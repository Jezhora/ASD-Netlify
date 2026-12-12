import type { ProductBrand } from '../model/types';

export const productCardLabels = {
  oem: 'OEM:',
  stock: 'В наличии',
  order: 'Под заказ от 20 дней',
  vat: 'ЦЕНА С НДС',
  unit: 'ЦЕНА ЗА ШТ.',
  request: 'По запросу',
} as const;

export const productLogos = {
  claas: { src: '/brands/Claas.png', width: 58, height: 14 },
  'john-deere': { src: '/brands/JohnDeere.png', width: 60, height: 14 },
} as const satisfies Record<
  ProductBrand,
  { src: string; width: number; height: number }
>;
