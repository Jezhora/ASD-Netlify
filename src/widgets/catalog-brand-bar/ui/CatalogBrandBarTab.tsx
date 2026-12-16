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
        'relative z-10 inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-xs leading-4 tracking-[0.3px] whitespace-nowrap transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:px-6 md:py-2.5',
        isActive
          ? 'text-appPrimary font-semibold'
          : 'text-appCatalogTextSecondary hover:text-appSecondary font-medium',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'bg-appFooterIcon shrink-0 rounded-full',
          isActive ? 'mr-3 size-2.5 opacity-100' : 'mr-0 size-0 opacity-0',
        )}
      />
      <span className="inline-flex items-center gap-3">
        <CatalogBrandBarLogo
          src={logoSrc}
          width={logoWidth}
          height={logoHeight}
        />
        {caption}
      </span>
    </Link>
  );
}
