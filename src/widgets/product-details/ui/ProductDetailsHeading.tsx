import { type ProductDetailsData, productDetailsLabels } from '../config/content';

type ProductDetailsHeadingProps = {
  product: ProductDetailsData;
};

export function ProductDetailsHeading({ product }: ProductDetailsHeadingProps) {
  return (
    <div className="flex flex-col gap-1.5 lg:gap-2">
      <p className="text-appFooterTabletText lg:text-appProductDetailsText text-sm leading-5 tracking-[0.7px] uppercase lg:text-base lg:leading-6 lg:tracking-[0.8px]">
        {productDetailsLabels.oem} {product.oem}
      </p>
      <h1 className="text-appCatalogText text-2xl leading-7.5 font-bold whitespace-pre-line lg:text-[32px] lg:leading-10 lg:tracking-[-0.7px]">
        {product.title}
      </h1>
    </div>
  );
}
