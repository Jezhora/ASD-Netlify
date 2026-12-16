import { productCardLabels } from '../config/content';

type ProductInfoProps = {
  origin: string;
  oem: string;
  title: string;
};

export function ProductInfo({ origin, oem, title }: ProductInfoProps) {
  return (
    <div className="mt-3 flex flex-col">
      <p className="text-textFooter text-xs leading-4">{origin}</p>
      <h3 className="text-appPrimary mt-1 min-h-10 text-base leading-5 font-bold lg:text-[15px] lg:leading-5">
        {title}
      </h3>
      <p className="text-appStatusText mt-1 text-[13px] leading-5 font-semibold">
        {productCardLabels.oem} {oem}
      </p>
    </div>
  );
}
