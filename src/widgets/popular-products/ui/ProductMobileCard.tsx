import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import {
  productCardBackground,
  productCardBorder,
  productCardShadow,
  productMobileDetailsClassName,
} from '../model/productCardSurface';
import type { Product } from '../model/types';
import {
  ProductInfo,
  ProductMobileBrand,
  ProductMobilePrice,
  ProductMobileStock,
} from './index';

type ProductMobileCardProps = {
  product: Product;
  oemLabel: string;
  stockLabel: string;
  priceLabel: string;
  detailsLabel: string;
  href: string;
};

export function ProductMobileCard({
  product,
  oemLabel,
  stockLabel,
  priceLabel,
  detailsLabel,
  href,
}: ProductMobileCardProps) {
  return (
    <article
      className={cn(
        'rounded-image flex flex-col border p-4',
        productCardBackground[product.brand],
        productCardBorder[product.brand],
        productCardShadow[product.brand],
      )}
    >
      <div className="flex items-center justify-between gap-3 pb-2">
        <ProductMobileStock
          stock={product.mobileStock}
          label={stockLabel}
        />
        <ProductMobileBrand brand={product.brand} />
      </div>
      <ProductInfo
        title={product.mobileTitle}
        description={oemLabel}
        className="flex flex-col gap-2 py-1"
        titleClassName="text-appPrimary tracking-0 text-[17px] leading-[23.38px] font-bold"
        descriptionClassName="text-textLight text-xs leading-4 font-semibold"
      >
        <p className="text-appFooterMobileText pt-1 text-xs leading-4.5">
          {product.mobileMeta}
        </p>
      </ProductInfo>
      <div className="border-appBrandBackground mt-3 flex items-end justify-between gap-3 border-t pt-3">
        <ProductMobilePrice
          label={priceLabel}
          price={product.mobilePrice}
        />
        <Button
          href={href}
          className={cn(
            'hover:bg-appButtonLight shadow-shadowLight rounded-sidebar px-4 py-2 text-sm leading-5 font-bold tracking-[0.7px]',
            productMobileDetailsClassName[product.brand],
          )}
        >
          {detailsLabel}
        </Button>
      </div>
    </article>
  );
}
