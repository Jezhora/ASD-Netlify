import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

type AdvantageCardFooterProps = {
  note: string;
  noteCompact: string;
  noteClassName: string;
  icon: ReactNode;
};

export function AdvantageCardFooter({
  note,
  noteCompact,
  noteClassName,
  icon,
}: AdvantageCardFooterProps) {
  return (
    <p className="border-appItemBorder mt-2 hidden items-center justify-between gap-1 border-t pt-4 text-xs leading-4 font-semibold md:flex lg:mt-6">
      <span className={cn('text-textLight', noteClassName)}>
        <span className="lg:hidden">{noteCompact}</span>
        <span className="hidden lg:inline">{note}</span>
      </span>
      <span className="hidden lg:inline-flex">{icon}</span>
    </p>
  );
}
