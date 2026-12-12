import Link from 'next/link';

import { cn } from '@/shared/lib/shadcn/utils';

import { catalogBrandBarContent } from '../config/content';
import { CatalogBrandBarLogo } from './CatalogBrandBarLogo';

type CatalogBrandBarTabProps = {
  href: string;
  label: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  isActive: boolean;
};

export function CatalogBrandBarTab({
  href,
  label,
  logoSrc,
  logoWidth,
  logoHeight,
  isActive,
}: CatalogBrandBarTabProps) {
  const caption = isActive
    ? `${label} ${catalogBrandBarContent.activeSuffix}`
    : label;

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'inline-flex cursor-pointer items-center gap-3 rounded-full px-4 py-2 text-xs leading-4 tracking-[0.3px] whitespace-nowrap md:px-6 md:py-2.5',
        isActive
          ? 'bg-appTertiary text-appPrimary font-semibold [box-shadow:var(--shadow-soft),var(--shadow-hard)]'
          : 'text-appCatalogTextSecondary hover:text-appSecondary font-medium',
      )}
    >
      {isActive ? (
        <span
          aria-hidden="true"
          className="bg-appFooterIcon size-2.5 shrink-0 rounded-full"
        />
      ) : null}
      <CatalogBrandBarLogo
        src={logoSrc}
        width={logoWidth}
        height={logoHeight}
      />
      {caption}
    </Link>
  );
}
