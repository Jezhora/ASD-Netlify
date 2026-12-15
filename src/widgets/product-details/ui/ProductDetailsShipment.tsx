import { Zap } from 'lucide-react';

import type { ProductDetailsData } from '../config/content';

type ProductDetailsShipmentProps = {
  product: ProductDetailsData;
};

export function ProductDetailsShipment({ product }: ProductDetailsShipmentProps) {
  return (
    <p className="bg-appButtonLight text-appCatalogText lg:border-appBorderTabletSecondary mt-1 flex items-center gap-2 p-3 text-sm leading-5 font-medium tracking-[0.7px] lg:mt-0 lg:border-t lg:bg-transparent lg:px-0 lg:pt-4 lg:pb-0 lg:text-base lg:leading-6 lg:font-normal lg:tracking-normal">
      <Zap
        aria-hidden="true"
        className="text-appCatalogAssuranceIcon size-5 shrink-0"
      />
      <span className="font-semibold lg:font-normal">{product.shipmentLabel}</span>
      {product.shipmentValue}
    </p>
  );
}
