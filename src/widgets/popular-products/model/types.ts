export const productBrands = {
  'john-deere': {
    label: 'John Deere',
    imageSrc: '/brands/JohnDeere.png',
    width: 205,
    height: 40,
  },
  claas: {
    label: 'Claas',
    imageSrc: '/brands/Claas.png',
    width: 171,
    height: 30,
  },
} as const;

export type ProductBrand = keyof typeof productBrands;

export type ProductMobileStock =
  | { readonly kind: 'available'; readonly count?: number }
  | { readonly kind: 'warehouse'; readonly place: string };

export type Product = {
  id: string;
  brand: ProductBrand;
  oem: readonly [string, string];
  title: string;
  country: string;
  imageSrc: string;
  tabletOem: string;
  description: string;
  price: string;
  stockCount: number;
  mobileTitle: string;
  mobileMeta: string;
  mobilePrice: string;
  mobileStock: ProductMobileStock;
  mobileOem?: readonly [string, string];
};
