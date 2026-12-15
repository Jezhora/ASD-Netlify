import { PAGES } from '@/shared/config/pages-url.config';

import type { Product } from '@/entities/product';

export const productDetailsLabels = {
  oem: 'OEM:',
  country: 'Страна:',
  decrease: 'Уменьшить количество',
  increase: 'Увеличить количество',
  stock: 'В наличии:',
  pieces: 'шт',
  order: 'Под заказ от 20 дней',
  request: 'По запросу',
  vat: 'Цена с НДС',
  unit: 'Цена за шт.',
  delivery: 'Бесплатная доставка до терминала ТК при заказе от 30 000 ₽',
  shipmentLabel: 'Экспресс-отгрузка:',
  shipmentValue: 'Отгрузка в день оплаты',
  cart: 'В корзину',
} as const;

const productDetailsBadges = {
  claas: 'CLAAS OEM',
  'john-deere': 'JOHN DEERE OEM',
} as const;

const productBreadcrumbBrands = {
  claas: { label: 'Claas', href: PAGES.CLAAS },
  'john-deere': { label: 'John Deere', href: PAGES.JOHN_DEERE },
} as const;

export const productBreadcrumbLabels = {
  home: 'Главная',
  catalog: 'Каталог запчастей',
} as const;

export type ProductBreadcrumbItem = {
  id: string;
  label: string;
  href?: string;
};

export function getProductBreadcrumbs(
  product: ProductDetailsData,
): ProductBreadcrumbItem[] {
  const brand = productBreadcrumbBrands[product.brand];

  return [
    { id: 'home', label: productBreadcrumbLabels.home, href: PAGES.HOME },
    { id: 'catalog', label: productBreadcrumbLabels.catalog, href: PAGES.CATALOG },
    { id: 'brand', label: brand.label, href: brand.href },
    { id: 'product', label: product.title.replaceAll('\n', ' ') },
  ];
}

export type ProductDetailsData = {
  brand: Product['brand'];
  oem: string;
  title: string;
  origin: string;
  imageSrc: string;
  badge: string;
  price: string;
  priceCaption: string;
  delivery: string;
  stockCount: number;
  shipmentLabel: string;
  shipmentValue: string;
  cart: string;
};

export function toProductDetails(product: Product): ProductDetailsData {
  const offer = product.offer;

  return {
    brand: product.brand,
    oem: product.oem,
    title: product.title,
    origin: product.origin,
    imageSrc: product.imageSrc,
    badge: productDetailsBadges[product.brand],
    price: offer.kind === 'price' ? offer.amount : productDetailsLabels.request,
    priceCaption: offer.kind === 'price' ? productDetailsLabels[offer.caption] : '',
    delivery: productDetailsLabels.delivery,
    stockCount: product.stockCount ?? 0,
    shipmentLabel: productDetailsLabels.shipmentLabel,
    shipmentValue: productDetailsLabels.shipmentValue,
    cart: productDetailsLabels.cart,
  };
}

export function productDetailsHref(oem: string) {
  return `${PAGES.PRODUCT}/${oem}`;
}
