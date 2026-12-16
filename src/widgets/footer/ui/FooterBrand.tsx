import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Logo } from '@/shared/ui/logo';

type FooterBrandProps = {
  description: string;
  className?: string;
  logoClassName?: string;
  children?: ReactNode;
};

export function FooterBrand({
  description,
  className,
  logoClassName,
  children,
}: FooterBrandProps) {
  return (
    <div className={cn('flex max-w-xs flex-col gap-4 pb-15.5', className)}>
      <div className="w-fit">
        <Logo className={logoClassName} />
      </div>
      <p>{description}</p>
      {children}
    </div>
  );
}
