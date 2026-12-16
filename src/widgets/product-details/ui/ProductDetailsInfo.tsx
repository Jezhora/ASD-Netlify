import type { ProductDetailsData } from '../config/content';
import { ProductDetailsDelivery } from './ProductDetailsDelivery';
import { ProductDetailsHeading } from './ProductDetailsHeading';
import { ProductDetailsOrigin } from './ProductDetailsOrigin';
import { ProductDetailsPrice } from './ProductDetailsPrice';
import { ProductDetailsPurchase } from './ProductDetailsPurchase';
import { ProductDetailsShipment } from './ProductDetailsShipment';
import { ProductDetailsStock } from './ProductDetailsStock';

type ProductDetailsInfoProps = {
  product: ProductDetailsData;
};

export function ProductDetailsInfo({ product }: ProductDetailsInfoProps) {
  return (
    <div className="border-appBorderTabletSecondary shadow-shadowSoft rounded-input bg-appPrimary flex flex-col gap-4 lg:gap-6 lg:border lg:p-8">
      <ProductDetailsHeading product={product} />
      <div className="border-appBorderTabletSecondary -mt-2 lg:mt-0 lg:border-y lg:py-3">
        <ProductDetailsOrigin product={product} />
      </div>
      <ProductDetailsPrice product={product} />
      <ProductDetailsDelivery product={product} />
      <ProductDetailsStock product={product} />
      <ProductDetailsPurchase product={product} />
      <ProductDetailsShipment product={product} />
    </div>
  );
}
