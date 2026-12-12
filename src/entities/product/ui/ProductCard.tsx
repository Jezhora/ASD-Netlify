import type { ReactNode } from 'react';

import type { Product } from '../model/types';
import { ProductImage } from './ProductImage';
import { ProductInfo } from './ProductInfo';
import { ProductLogo } from './ProductLogo';
import { ProductPrice } from './ProductPrice';
import { ProductStock } from './ProductStock';

type ProductCardProps = {
  product: Product;
  action?: ReactNode;
};

export function ProductCard({ product, action }: ProductCardProps) {
  return (
    <article className="border-appProductCardBorder bg-appTertiary rounded-tabletCard flex h-full flex-col border p-5 [box-shadow:var(--shadow-soft),var(--shadow-hard)]">
      <div className="flex flex-col gap-1 pb-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <ProductStock availability={product.availability} />
          <ProductLogo brand={product.brand} />
        </div>
        <ProductImage
          src={product.imageSrc}
          alt={product.title}
          origin={product.origin}
        />
        <ProductInfo
          oem={product.oem}
          title={product.title}
        />
      </div>
      <div className="border-appBorderMobile mt-auto flex flex-wrap items-end justify-between gap-3 border-t pt-4">
        <ProductPrice offer={product.offer} />
        {action}
      </div>
    </article>
  );
}
