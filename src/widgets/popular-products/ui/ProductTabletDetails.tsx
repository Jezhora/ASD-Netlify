import { ArrowRight } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

type ProductTabletDetailsProps = {
  href: string;
  label: string;
  textClassName: string;
};

export function ProductTabletDetails({
  href,
  label,
  textClassName,
}: ProductTabletDetailsProps) {
  return (
    <Button
      href={href}
      className={cn(
        'bg-appPrimary hover:bg-appButtonLight shadow-shadowSoft rounded-sidebar gap-1.5 px-4 py-2 text-xs leading-4',
        textClassName,
      )}
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-4"
      />
    </Button>
  );
}
