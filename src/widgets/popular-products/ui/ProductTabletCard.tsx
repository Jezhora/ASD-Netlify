import { cn } from '@/shared/lib/shadcn/utils';

import {
  productCardBackground,
  productCardBorder,
  productCardShadow,
  productDetailsText,
} from '../model/productCardSurface';
import { type Product, productBrands } from '../model/types';
import {
  ProductBrand,
  ProductInfo,
  ProductTabletDetails,
  ProductTabletOem,
  ProductTabletPrice,
  ProductTabletStock,
} from './index';

type ProductTabletCardProps = {
  product: Product;
  oemLabel: string;
  vatLabel: string;
  stockLabel: string;
  detailsLabel: string;
  href: string;
};

export function ProductTabletCard({
  product,
  oemLabel,
  vatLabel,
  stockLabel,
  detailsLabel,
  href,
}: ProductTabletCardProps) {
  return (
    <article
      className={cn(
        'rounded-tabletCard flex h-full flex-col border p-7',
        productCardBackground[product.brand],
        productCardBorder[product.brand],
        productCardShadow[product.brand],
      )}
    >
      <div className="flex items-center justify-between gap-3 pb-4">
        <ProductTabletOem label={oemLabel} />
        <ProductBrand brand={product.brand} />
      </div>
      <ProductInfo
        title={`${product.title} ${productBrands[product.brand].label}`}
        description={product.description}
      >
        <ProductTabletPrice
          price={product.price}
          vatLabel={vatLabel}
        />
      </ProductInfo>
      <div className="border-appBrandBackground mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <ProductTabletStock label={stockLabel} />
        <ProductTabletDetails
          href={href}
          label={detailsLabel}
          textClassName={productDetailsText[product.brand]}
        />
      </div>
    </article>
  );
}
