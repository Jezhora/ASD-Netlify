import { ArrowRight } from 'lucide-react';

import { Button } from '@/shared/ui/button';

import { popularProductsMobileContent } from '../config/content';

export function PopularProductsMobileCatalog() {
  return (
    <Button
      href={popularProductsMobileContent.catalogHref}
      className="bg-appLightBackground border-appBorderTabletSecondary text-appFooterBg hover:bg-appBorderColor shadow-shadowSoft rounded-sidebar w-full px-4 pt-4 pb-3 text-sm leading-6 font-bold"
    >
      {popularProductsMobileContent.catalogLabel}
      <ArrowRight
        aria-hidden="true"
        className="size-4"
      />
    </Button>
  );
}
