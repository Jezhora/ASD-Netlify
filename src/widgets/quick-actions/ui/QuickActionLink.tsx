import type { LucideIcon } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

type QuickActionLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  className?: string;
};

export function QuickActionLink({
  href,
  label,
  icon: Icon,
  className,
}: QuickActionLinkProps) {
  return (
    <Button
      href={href}
      className={cn('flex-1 rounded-full px-4 py-2.5', className)}
    >
      <Icon
        aria-hidden="true"
        className="size-4"
      />
      {label}
    </Button>
  );
}
