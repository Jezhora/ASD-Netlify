import { productAnalogsContent } from '../config/content';

type ProductAnalogsOemProps = {
  oem: string;
};

export function ProductAnalogsOem({ oem }: ProductAnalogsOemProps) {
  return (
    <p className="text-appFooterTabletText lg:text-appProductDetailsText text-xs leading-4 font-semibold tracking-[0.6px] uppercase lg:text-base lg:leading-6 lg:font-normal lg:tracking-[0.8px]">
      {productAnalogsContent.oem} {oem}
    </p>
  );
}
