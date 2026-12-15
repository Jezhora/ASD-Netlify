import { Truck } from 'lucide-react';

import type { ProductDetailsData } from '../config/content';

type ProductDetailsDeliveryProps = {
  product: ProductDetailsData;
};

export function ProductDetailsDelivery({ product }: ProductDetailsDeliveryProps) {
  return (
    <div className="bg-appLightBackground lg:bg-appProductDetailsBackground lg:border-appBorderTabletSecondary rounded-input flex items-start gap-2.5 p-3.5 lg:items-center lg:gap-3 lg:border lg:p-4">
      <Truck
        aria-hidden="true"
        className="text-appCatalogAssuranceIcon mt-0.5 size-5 shrink-0 lg:mt-0"
      />
      <p className="textappCatalogTextSecondary text-base leading-5.5 lg:leading-6">
        {product.delivery}
      </p>
    </div>
  );
}
