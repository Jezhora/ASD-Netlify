import { cn } from '@/shared/lib/shadcn/utils';

import { type ProductBrand, productBrands } from '../model/types';

const productMobileBrandClassName = {
  'john-deere': 'text-textLight bg-appJohnDeereBackground',
  claas: 'text-appBrandClaas bg-appClaasBackground',
} as const satisfies Record<ProductBrand, string>;

type ProductMobileBrandProps = {
  brand: ProductBrand;
};

export function ProductMobileBrand({ brand }: ProductMobileBrandProps) {
  return (
    <p
      className={cn(
        'rounded-sidebar px-2 pt-[0.75px] pb-[1.75px] text-[11px] leading-[16.5px] font-bold tracking-[0.55px] uppercase',
        productMobileBrandClassName[brand],
      )}
    >
      {productBrands[brand].label}
    </p>
  );
}
