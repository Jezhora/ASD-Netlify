import { cn } from '@/shared/lib/shadcn/utils';

import type { ProductMobileStock } from '../model/types';

const productMobileStockClassName = {
  available: 'bg-textLight text-appStatusCardTextSecondary',
  warehouse: 'bg-appBrandBackground text-appPrimary',
} as const satisfies Record<ProductMobileStock['kind'], string>;

type ProductMobileStockProps = {
  stock: ProductMobileStock;
  label: string;
};

export function ProductMobileStock({ stock, label }: ProductMobileStockProps) {
  return (
    <p
      className={cn(
        'rounded-sidebar px-2.5 py-0.5 text-[11px] leading-[16.5px] font-bold',
        productMobileStockClassName[stock.kind],
      )}
    >
      {label}
    </p>
  );
}
