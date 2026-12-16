import Image from 'next/image';

import type { ProductDetailsData } from '../config/content';
import { ProductDetailsBadge } from './ProductDetailsBadge';

type ProductDetailsMediaProps = {
  product: ProductDetailsData;
};

export function ProductDetailsMedia({ product }: ProductDetailsMediaProps) {
  return (
    <div className="border-appBorderTabletSecondary shadow-shadowSoft rounded-input bg-appProductDetailsBackground relative flex flex-col px-4 py-4 md:px-8 md:py-6 lg:border lg:px-6 lg:py-15">
      <div className="mt-4 mb-6 w-full lg:mt-6 lg:mb-8">
        <Image
          src={product.imageSrc}
          alt={product.title}
          width={596}
          height={454}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <ProductDetailsBadge label={product.badge} />
    </div>
  );
}
