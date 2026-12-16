import { productCardLabels } from '../config/content';
import type { ProductOffer } from '../model/types';

type ProductPriceProps = {
  offer: ProductOffer;
};

export function ProductPrice({ offer }: ProductPriceProps) {
  return (
    <div className="flex min-w-0 flex-col">
      {offer.kind === 'price' ? (
        <p className="text-appFooterTextSecondary text-[11px] leading-4">
          {productCardLabels[offer.caption]}
        </p>
      ) : null}
      <p className="text-appPrimary text-xl leading-7 font-bold lg:text-[22px] lg:leading-7">
        {offer.kind === 'request' ? productCardLabels.request : offer.amount}
      </p>
    </div>
  );
}
