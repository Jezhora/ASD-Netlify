import { productCardLabels } from '../config/content';
import type { ProductOffer } from '../model/types';

type ProductPriceProps = {
  offer: ProductOffer;
};

export function ProductPrice({ offer }: ProductPriceProps) {
  return (
    <div className="flex min-w-0 flex-col">
      {offer.kind === 'price' ? (
        <p className="text-appProductCardPriceText text-[10px] leading-3.75 uppercase">
          {productCardLabels[offer.caption]}
        </p>
      ) : null}
      <p className="text-appPrimary text-lg leading-7 font-bold">
        {offer.kind === 'request' ? productCardLabels.request : offer.amount}
      </p>
    </div>
  );
}
