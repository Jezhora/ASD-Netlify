import Link from 'next/link';

import { cn } from '@/shared/lib/shadcn/utils';

type HeaderNavLinkProps = {
  href: string;
  label: string;
  isActive?: boolean;
};

export function HeaderNavLink({
  href,
  label,
  isActive = false,
}: HeaderNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'text-textHeader hover:text-appTertiary rounded-full py-2 text-sm leading-5 font-semibold whitespace-nowrap transition-colors lg:text-base lg:leading-6 lg:font-medium',
        isActive && 'text-textSecondary',
      )}
    >
      {label}
    </Link>
  );
}
