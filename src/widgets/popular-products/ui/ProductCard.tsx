import { cn } from '@/shared/lib/shadcn/utils';

import {
  productCardBackground,
  productCardBorder,
  productCardShadow,
  productDetailsText,
} from '../model/productCardSurface';
import type { Product } from '../model/types';
import {
  ProductBrand,
  ProductFooter,
  ProductImage,
  ProductStock,
  ProductTitle,
} from './index';

const productStockCheckBackground = {
  'john-deere': 'bg-appPrimary text-appSecondary',
  claas: 'bg-appSecondary',
} as const satisfies Record<Product['brand'], string>;

const productDetailsIconBackground = {
  'john-deere': 'bg-appSecondary',
  claas: 'bg-appTertiary',
} as const satisfies Record<Product['brand'], string>;

const productStockBackground = {
  'john-deere': 'bg-appItemBorder',
  claas: 'bg-appBrandBackground',
} as const satisfies Record<Product['brand'], string>;

export type ProductCardLabels = {
  oem: string;
  stock: string;
  country: string;
  details: string;
};

type ProductCardProps = {
  product: Product;
  labels: ProductCardLabels;
  href: string;
};

export function ProductCard({ product, labels, href }: ProductCardProps) {
  return (
    <article
      className={cn(
        'rounded-modal gap-auto flex h-full flex-col border p-7',
        productCardBackground[product.brand],
        productCardBorder[product.brand],
        productCardShadow[product.brand],
      )}
    >
      <div className="flex justify-between gap-3">
        <ProductBrand brand={product.brand} />
        <ProductStock
          label={labels.stock}
          className={productStockBackground[product.brand]}
          checkClassName={productStockCheckBackground[product.brand]}
        />
      </div>
      <ProductTitle
        oemLabel={labels.oem}
        oem={product.oem}
        title={product.title}
      />
      <ProductImage
        src={product.imageSrc}
        alt={product.title}
      />
      <ProductFooter
        countryLabel={labels.country}
        country={product.country}
        detailsLabel={labels.details}
        href={href}
        textClassName={productDetailsText[product.brand]}
        iconClassName={productDetailsIconBackground[product.brand]}
      />
    </article>
  );
}
