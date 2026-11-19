import { ArrowRight } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import { deliveryContent } from '../config/content';

type DeliveryCatalogLinkProps = {
  iconCircle?: boolean;
  className?: string;
};

export function DeliveryCatalogLink({
  iconCircle = true,
  className,
}: DeliveryCatalogLinkProps) {
  const arrow = (
    <ArrowRight
      aria-hidden="true"
      className="size-4"
    />
  );

  return (
    <Button
      href={deliveryContent.catalogHref}
      className={cn('w-fit p-3 px-7 md:mt-3 lg:py-3.5 lg:text-base', className)}
    >
      {deliveryContent.catalogLabel}
      {iconCircle ? (
        <div className="bg-appItemBorder inline-flex size-6 shrink-0 items-center justify-center rounded-full">
          {arrow}
        </div>
      ) : (
        arrow
      )}
    </Button>
  );
}
