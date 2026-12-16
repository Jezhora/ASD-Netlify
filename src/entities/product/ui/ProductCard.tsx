import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

import type { Product, ProductBrand } from '../model/types';
import { ProductImage } from './ProductImage';
import { ProductInfo } from './ProductInfo';
import { ProductLogo } from './ProductLogo';
import { ProductPrice } from './ProductPrice';
import { ProductStock } from './ProductStock';

const productCardBackground = {
  'john-deere': 'bg-appSecondary',
  claas: 'bg-appTertiary',
} as const satisfies Record<ProductBrand, string>;

type ProductCardProps = {
  product: Product;
  action?: ReactNode;
};

export function ProductCard({ product, action }: ProductCardProps) {
  return (
    <article
      className={cn(
        'rounded-highlight shadow-shadowSoft flex h-full flex-col p-3.5 md:p-4',
        productCardBackground[product.brand],
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <ProductLogo brand={product.brand} />
        <ProductStock availability={product.availability} />
      </div>
      <ProductImage
        src={product.imageSrc}
        alt={product.title}
      />
      <ProductInfo
        origin={product.origin}
        oem={product.oem}
        title={product.title}
      />
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <ProductPrice offer={product.offer} />
        {action}
      </div>
    </article>
  );
}
