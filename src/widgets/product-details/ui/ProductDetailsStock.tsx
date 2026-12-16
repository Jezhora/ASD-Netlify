import { type ProductDetailsData, productDetailsLabels } from '../config/content';

type ProductDetailsStockProps = {
  product: ProductDetailsData;
};

export function ProductDetailsStock({ product }: ProductDetailsStockProps) {
  return (
    <p className="text-appCatalogAssuranceIcon lg:text-appCatalogText flex items-center gap-2 text-sm leading-5 font-semibold tracking-[0.7px] lg:text-base lg:leading-6 lg:tracking-normal">
      <span
        aria-hidden="true"
        className="bg-appCatalogAssuranceIcon size-2.5 shrink-0 rounded-full"
      />
      {productDetailsLabels.stock} {product.stockCount} {productDetailsLabels.pieces}
    </p>
  );
}
