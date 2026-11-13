import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { popularProductsTabletContent } from '../config/content';
import { PopularProductsHeading } from './index';

export function PopularProductsTabletHeader() {
  return (
    <div className="border-appBorderTabletSecondary flex items-end justify-between gap-4 border-b pb-4">
      <PopularProductsHeading
        eyebrow={popularProductsTabletContent.eyebrow}
        title={popularProductsTabletContent.title}
        mark={false}
        className="flex flex-col gap-2.5 pt-[5.5px]"
        eyebrowClassName="text-appFooterTabletText text-xs leading-4 font-bold tracking-[0.6px] uppercase"
        titleClassName="text-appFooterBg text-[32px] leading-10 font-bold tracking-[-0.8px]"
      />
      <Link
        href={popularProductsTabletContent.catalogHref}
        className="text-appSecondary inline-flex shrink-0 items-center gap-1.5 text-sm leading-5 font-semibold"
      >
        {popularProductsTabletContent.catalogLabel}
        <ArrowRight
          aria-hidden="true"
          className="text-appSecondary size-4"
        />
      </Link>
    </div>
  );
}
