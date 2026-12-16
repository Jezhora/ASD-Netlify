import { CircleCheck } from 'lucide-react';

import { catalogBrandBarContent } from '../config/content';

export function CatalogBrandBarStatus() {
  return (
    <p className="text-appFooterTabletText inline-flex items-center gap-2 pr-4 text-xs leading-4 font-medium whitespace-nowrap">
      <CircleCheck
        aria-hidden="true"
        className="text-appFooterIcon size-4 shrink-0"
      />
      {catalogBrandBarContent.statusLabel}
    </p>
  );
}
