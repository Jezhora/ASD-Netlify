import { cn } from '@/shared/lib/shadcn/utils';

import { productCardLabels } from '../config/content';
import type { ProductAvailability } from '../model/types';

const stockClassName = {
  stock:
    'bg-appProductCardStockBackground border-appProductCardStock text-textLight',
  order:
    'bg-appProductCardStockBackgroundSecondary border-appProductCardStockSecondary text-appProductCardStockText',
} as const satisfies Record<ProductAvailability, string>;

const stockDotClassName = {
  stock: 'bg-textLight',
  order: 'bg-appProductCardStockTextSecondary',
} as const satisfies Record<ProductAvailability, string>;

type ProductStockProps = {
  availability: ProductAvailability;
};

export function ProductStock({ availability }: ProductStockProps) {
  return (
    <span
      className={cn(
        'inline-flex min-w-26.25 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] leading-[16.5px] font-semibold',
        stockClassName[availability],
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
