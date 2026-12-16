import { ArrowRight } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import { headerAccountLink } from '../config/navigation';

type HeaderAccountLinkProps = {
  className?: string;
};

export function HeaderAccountLink({ className }: HeaderAccountLinkProps) {
  return (
    <Button
      href={headerAccountLink.href}
      className={cn(
        'md:rounded-sidebar shrink-0 px-3 py-2 whitespace-nowrap md:px-5 md:py-2.5 lg:rounded-full',
        className,
      )}
    >
      {headerAccountLink.label}
      <ArrowRight
        aria-hidden="true"
        className="lg:bg-appPrimary/30 size-4 lg:size-5 lg:rounded-full"
      />
    </Button>
  );
}
