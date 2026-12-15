import { cn } from '@/shared/lib/shadcn/utils';

type ProductAnalogsPriceProps = {
  price: string;
  className?: string;
};

export function ProductAnalogsPrice({ price, className }: ProductAnalogsPriceProps) {
  return (
    <p
      className={cn(
        'text-appCatalogText lg:text-appCatalogAssuranceIcon font-bold lg:font-semibold',
        className,
      )}
    >
      {price}
    </p>
  );
}
