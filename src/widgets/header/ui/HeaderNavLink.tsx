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
        'text-textHeader hover:text-appTertiary rounded-full py-2 text-sm leading-5 font-semibold whitespace-nowrap underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 ease-out lg:text-base lg:leading-6 lg:font-medium',
        isActive &&
          'text-appSecondary hover:text-appSecondary font-semibold decoration-current lg:font-semibold',
      )}
    >
      {label}
    </Link>
  );
}
