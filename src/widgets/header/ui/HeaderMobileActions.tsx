'use client';

import { ShoppingCart, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { useEffect, useId, useRef, useState } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';
import { IconLink } from '@/shared/ui/icon-link';

import { headerAccountLink, headerCartLink } from '../config/navigation';
import { HeaderMenuButton } from './HeaderMenuButton';
import { HeaderNav } from './HeaderNav';

const headerIconLinks: { href: string; label: string; icon: LucideIcon }[] = [
  { href: headerAccountLink.href, label: 'Кабинет', icon: User },
  { href: headerCartLink.href, label: headerCartLink.label, icon: ShoppingCart },
];

export function HeaderMobileActions() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenPath(null);
      }
    };

    const timeoutId = window.setTimeout(() => {
      document.addEventListener('pointerdown', handlePointerDown);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className="contents md:hidden"
    >
      <div className="ml-auto flex items-center gap-2">
        {headerIconLinks.map(({ href, label, icon: Icon }) => (
          <IconLink
            key={href}
            href={href}
            label={label}
          >
            <Icon
              aria-hidden="true"
              className="size-5"
            />
          </IconLink>
        ))}
        <HeaderMenuButton
          isOpen={isOpen}
          menuId={menuId}
          onClick={() => setOpenPath(isOpen ? null : pathname)}
        />
      </div>
      <HeaderNav
        id={menuId}
        inert={!isOpen}
        className={cn(
          'border-appBorderTertiary bg-appPrimary shadow-shadowLight absolute inset-x-0 top-full z-30 origin-top flex-col items-stretch gap-1 border-b px-4 py-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
          isOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0',
        )}
        onNavigate={() => setOpenPath(null)}
      />
    </div>
  );
}
