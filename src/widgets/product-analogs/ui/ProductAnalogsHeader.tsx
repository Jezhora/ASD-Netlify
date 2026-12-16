import { productAnalogsContent } from '../config/content';

export function ProductAnalogsHeader() {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-appCatalogAssuranceIcon lg:text-appProductDetailsText text-xs leading-4 font-semibold tracking-[0.6px] uppercase lg:text-base lg:leading-6 lg:font-normal lg:tracking-[0.8px]">
        {productAnalogsContent.eyebrow}
      </p>
      <h2 className="text-appCatalogText text-2xl leading-7.5 font-bold lg:text-[32px] lg:leading-10 lg:tracking-[-0.32px]">
        {productAnalogsContent.title}
      </h2>
    </div>
  );
}
