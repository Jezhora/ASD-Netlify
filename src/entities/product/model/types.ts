export type ProductBrand = 'claas' | 'john-deere';

export type ProductAvailability = 'stock' | 'order';

export type ProductOffer =
  { kind: 'price'; caption: 'vat' | 'unit'; amount: string } | { kind: 'request' };

export type Product = {
  id: string;
  brand: ProductBrand;
  oem: string;
  title: string;
  origin: string;
  imageSrc: string;
  availability: ProductAvailability;
  stockCount?: number;
  offer: ProductOffer;
};
