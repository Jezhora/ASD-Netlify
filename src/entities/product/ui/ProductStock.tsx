import { cn } from '@/shared/lib/shadcn/utils';

import { productCardLabels } from '../config/content';
import type { ProductAvailability } from '../model/types';

const stockTextClassName = {
  stock: 'text-appPrimary',
  order: 'text-appProductCardStockText',
} as const satisfies Record<ProductAvailability, string>;

const stockDotClassName = {
  stock: 'bg-appStatusText',
  order: 'bg-appBrandClaasMark',
} as const satisfies Record<ProductAvailability, string>;

type ProductStockProps = {
  availability: ProductAvailability;
};

export function ProductStock({ availability }: ProductStockProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-end gap-1.5 text-right text-xs leading-4 font-medium whitespace-nowrap',
        stockTextClassName[availability],
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-1.5 shrink-0 rounded-full',
          stockDotClassName[availability],
        )}
      />
      {productCardLabels[availability]}
    </span>
  );
}
