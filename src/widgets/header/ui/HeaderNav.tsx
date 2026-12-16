'use client';

import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib/shadcn/utils';

import { headerNavigation, isHeaderLinkActive } from '../config/navigation';
import { HeaderNavLink } from './index';

type HeaderNavProps = {
  className?: string;
  id?: string;
  inert?: boolean;
  onNavigate?: () => void;
};

export function HeaderNav({
  className,
  id,
  inert = false,
  onNavigate,
}: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <nav
      id={id}
      aria-hidden={inert || undefined}
      aria-label="Основная навигация"
      inert={inert || undefined}
      className={cn(
        'flex items-center justify-center gap-3 md:flex-wrap md:gap-2 lg:gap-8',
        className,
      )}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
          onNavigate?.();
        }
      }}
    >
      {headerNavigation.map((item) => (
        <HeaderNavLink
          key={item.href}
          href={item.href}
          isActive={isHeaderLinkActive(pathname, item.href)}
          label={item.label}
        />
      ))}
    </nav>
  );
}
