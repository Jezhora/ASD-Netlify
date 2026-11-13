import { Check } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';

type ProductStockProps = {
  label: string;
  className?: string;
  checkClassName?: string;
};

export function ProductStock({
  label,
  className,
  checkClassName,
}: ProductStockProps) {
  return (
    <span
      className={cn(
        'border-appItemBorder backdrop-blur-backdropFilterHeader text-appPrimary inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs leading-4 font-semibold',
        className,
      )}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          'bg-appStatusText text-appPrimary inline-flex size-4 items-center justify-center rounded-full',
          checkClassName,
        )}
      >
        <Check
          className="size-2.5"
          strokeWidth={3}
        />
      </span>
    </span>
  );
}
