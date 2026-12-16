import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { popularProductsMobileContent } from '../config/content';
import { PopularProductsHeading } from './index';

export function PopularProductsMobileHeader() {
  return (
    <div className="flex items-end justify-between gap-4">
      <PopularProductsHeading
        eyebrow={popularProductsMobileContent.eyebrow}
        title={popularProductsMobileContent.title}
        mark={false}
        className="flex min-w-0 flex-1 flex-col gap-[2.5px] pt-[5.5px]"
        eyebrowClassName="text-appSecondary text-xs leading-4 font-bold tracking-[0.6px] uppercase"
        titleClassName="text-appFooterBg text-2xl leading-8 font-bold tracking-0"
      />
      <Link
        href={popularProductsMobileContent.allHref}
        className="text-appSecondary inline-flex shrink-0 items-center gap-1 pb-1 text-xs leading-4 font-bold"
      >
        {popularProductsMobileContent.allLabel}
        <ArrowRight
          aria-hidden="true"
          className="size-3"
        />
      </Link>
    </div>
  );
}
