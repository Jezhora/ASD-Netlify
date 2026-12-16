import { Tractor } from 'lucide-react';

import { notFoundContent } from '../config/content';

export function NotFoundBadge() {
  return (
    <p className="bg-appBorderMobile text-appDeliveryDescriptionText backdrop-backdropFilterCatalogHero inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs leading-4 font-medium">
      <Tractor
        aria-hidden="true"
        className="text-textLight size-3.5 shrink-0"
      />
      {notFoundContent.badge}
    </p>
  );
}
