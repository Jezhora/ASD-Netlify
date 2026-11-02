import Link from 'next/link';

import { cn } from '@/shared/lib/shadcn/utils';

type FooterLinkProps = {
  href: string;
  label: string;
  accent?: boolean;
  className?: string;
};

export function FooterLink({
  href,
  label,
  accent = false,
  className,
}: FooterLinkProps) {
  const linkClassName = cn(
    'transition-colors',
    accent
      ? 'text-appPrimary font-semibold hover:text-appFooterTextSecondary'
      : 'hover:text-textLight',
    className,
  );

  if (href.startsWith('/')) {
    return (
      <Link
        href={href}
        className={linkClassName}
      >
        {label}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={linkClassName}
    >
      {label}
    </a>
  );
}
