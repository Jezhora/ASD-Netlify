import { ArrowRight } from 'lucide-react';

import { PAGES } from '@/shared/config/pages-url.config';
import { Button } from '@/shared/ui/button';

import type { Product } from '@/entities/product';

import { catalogProductHref, catalogProductLabels } from '../config/content';

type CatalogProductActionProps = {
  product: Product;
};

export function CatalogProductAction({ product }: CatalogProductActionProps) {
  const isRequest = product.offer.kind === 'request';

  return (
    <Button
      href={
        isRequest
          ? catalogProductHref(product.brand, product.oem)
          : `${PAGES.PRODUCT}/${product.oem}`
      }
      className="bg-appFooterIcon hover:bg-appSecondary shrink-0 rounded-full px-3.5 py-2 text-xs leading-4 font-bold"
    >
      {isRequest ? catalogProductLabels.requestPrice : catalogProductLabels.details}
      <ArrowRight
        aria-hidden="true"
        className="size-3.5"
      />
    </Button>
  );
}
