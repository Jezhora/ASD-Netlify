import { ArrowRight } from 'lucide-react';

import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

type ArrowPillProps = {
  href: string;
  children: ReactNode;
  className?: string;
  textClassName?: string;
  iconClassName?: string;
};

export function ArrowPill({
  href,
  children,
  className,
  textClassName = 'text-appSecondary',
  iconClassName,
}: ArrowPillProps) {
  return (
    <Button
      href={href}
      className={cn(
        'bg-appPrimary border-appBorderColor hover:bg-appButtonLight shadow-shadowSoft flex gap-2 rounded-full border text-sm leading-5',
        textClassName,
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'bg-appSecondary text-appPrimary inline-flex size-5 shrink-0 items-center justify-center rounded-full',
          iconClassName,
        )}
      >
        <ArrowRight className="size-2.5" />
      </span>
    </Button>
  );
}
