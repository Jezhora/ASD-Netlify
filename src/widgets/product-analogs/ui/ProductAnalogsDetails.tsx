import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import { productAnalogHref, productAnalogsContent } from '../config/content';

type ProductAnalogsDetailsProps = {
  oem: string;
  className?: string;
};

export function ProductAnalogsDetails({
  oem,
  className,
}: ProductAnalogsDetailsProps) {
  return (
    <Button
      href={productAnalogHref(oem)}
      className={cn(
        'rounded-sidebar lg:rounded-sidebar shrink-0 px-5 py-2 text-sm leading-5 md:px-4 md:py-2 md:text-xs md:leading-4',
        className,
      )}
    >
      {productAnalogsContent.details}
    </Button>
  );
}
