import { productCardLabels } from '../config/content';

type ProductInfoProps = {
  oem: string;
  title: string;
};

export function ProductInfo({ oem, title }: ProductInfoProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-appFooterIcon pt-3 text-xs leading-4 font-bold tracking-normal">
        {productCardLabels.oem} {oem}
      </p>
      <h3 className="text-appPrimary text-base leading-6 font-bold">{title}</h3>
    </div>
  );
}
