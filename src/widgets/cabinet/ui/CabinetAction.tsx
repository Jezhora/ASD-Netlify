import { ArrowRight, SquareArrowRightEnter } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

type CabinetActionProps = {
  href: string;
  label: string;
  variant: 'primary' | 'outline';
  iconCircle?: boolean;
  className?: string;
};

export function CabinetAction({
  href,
  label,
  variant,
  iconCircle = true,
  className,
}: CabinetActionProps) {
  const isPrimary = variant === 'primary';

  return (
    <Button
      href={href}
      className={cn(
        'h-11 w-fit px-6 lg:h-12 lg:text-base',
        className,
        isPrimary
          ? 'lg:border-appItemBorder border-0 shadow-none lg:border'
          : 'border-appItemBorder md:border-appPrimary lg:border-appItemBorder hover:bg-appSecondary! border bg-transparent! shadow-none',
      )}
    >
      {label}
      {isPrimary ? (
        <>
          <SquareArrowRightEnter
            aria-hidden="true"
            className="size-4 shrink-0 md:hidden"
          />
          {iconCircle ? (
            <span className="bg-appItemBorder hidden size-6 shrink-0 items-center justify-center rounded-full md:inline-flex">
              <ArrowRight
                aria-hidden="true"
                className="size-4"
              />
            </span>
          ) : (
            <ArrowRight
              aria-hidden="true"
              className="hidden size-4 shrink-0 md:inline"
            />
          )}
        </>
      ) : null}
    </Button>
  );
}
