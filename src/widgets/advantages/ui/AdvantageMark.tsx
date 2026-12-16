import { Check } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';

type AdvantageMarkProps = {
  className?: string;
};

export function AdvantageMark({ className }: AdvantageMarkProps) {
  return (
    <span
      className={cn(
        'text-appPrimary backdrop-blur-backdropFilter hidden size-9 shrink-0 items-center justify-center rounded-full border lg:inline-flex',
        className,
      )}
    >
      <Check
        aria-hidden="true"
        className="size-4"
      />
    </span>
  );
}
