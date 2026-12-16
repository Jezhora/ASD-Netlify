import Link from 'next/link';

import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

export const iconLinkClassName =
  'inline-flex size-10 cursor-pointer items-center justify-center rounded-sidebar bg-appBorderTertiary text-appSecondary transition-colors hover:bg-appBorderColor md:rounded-full';

type IconLinkProps = {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
};

export function IconLink({ href, label, className, children }: IconLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(iconLinkClassName, className)}
    >
      {children}
    </Link>
  );
}
