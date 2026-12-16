import { ArrowPill } from '@/shared/ui/arrow-pill';

import { popularProductsContent } from '../config/content';
import { PopularProductsHeading } from './index';

export function PopularProductsHeader() {
  return (
    <div className="flex justify-between">
      <PopularProductsHeading
        eyebrow={popularProductsContent.eyebrow}
        title={popularProductsContent.title}
      />
      <ArrowPill
        href={popularProductsContent.catalogHref}
        className="self-end px-5 py-2.5 font-semibold"
      >
        {popularProductsContent.catalogLabel}
      </ArrowPill>
    </div>
  );
}
