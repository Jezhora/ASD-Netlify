import { Earth } from 'lucide-react';

import { type ProductDetailsData, productDetailsLabels } from '../config/content';

type ProductDetailsOriginProps = {
  product: ProductDetailsData;
};

export function ProductDetailsOrigin({ product }: ProductDetailsOriginProps) {
  return (
    <div className="text-appFooterTabletText lg:text-appCatalogText flex items-center gap-3 text-sm leading-5">
      <Earth
        aria-hidden="true"
        className="text-appCatalogAssuranceIcon size-5"
      />
      <div>
        <span className="hidden lg:inline">{productDetailsLabels.country} </span>
        <span className="font-normal lg:font-semibold">{product.origin}</span>
      </div>
    </div>
  );
}
