import type { ProductDetailsData } from '../config/content';

type ProductDetailsPriceProps = {
  product: ProductDetailsData;
};

export function ProductDetailsPrice({ product }: ProductDetailsPriceProps) {
  return (
    <div className="flex items-end gap-2.5 pt-1 lg:gap-4 lg:pt-0">
      <p className="text-appCatalogText lg:text-appCatalogAssuranceIcon text-[32px] leading-10 font-extrabold tracking-[-0.8px] lg:text-5xl lg:leading-14 lg:font-bold lg:tracking-[-0.96px]">
        {product.price}
      </p>
      {product.priceCaption ? (
        <p className="text-appFooterTabletText lg:text-appProductDetailsText text-sm leading-5 font-medium tracking-[0.7px] lg:text-base lg:leading-6 lg:font-normal lg:tracking-normal">
          {product.priceCaption}
        </p>
      ) : null}
    </div>
  );
}
