import type { ProductAnalog } from '../config/content';
import { ProductAnalogsDetails } from './ProductAnalogsDetails';
import { ProductAnalogsOem } from './ProductAnalogsOem';
import { ProductAnalogsOrigin } from './ProductAnalogsOrigin';
import { ProductAnalogsPrice } from './ProductAnalogsPrice';
import { ProductAnalogsStock } from './ProductAnalogsStock';

type ProductAnalogsDesktopCardProps = {
  analog: ProductAnalog;
};

export function ProductAnalogsDesktopCard({
  analog,
}: ProductAnalogsDesktopCardProps) {
  return (
    <article className="border-appBorderTabletSecondary shadow-shadowSoft rounded-input bg-appPrimary flex h-full flex-col gap-4 border p-6">
      <div className="flex flex-col gap-1">
        <ProductAnalogsOem oem={analog.oem} />
        <h3 className="text-appCatalogText text-xl leading-7 font-semibold whitespace-pre-line">
          {analog.title}
        </h3>
      </div>
      <div className="border-appBorderTabletSecondary @container/footer mt-auto flex flex-wrap items-end justify-between gap-3 border-t pt-4">
        <div className="flex flex-col gap-2">
          <ProductAnalogsOrigin origin={analog.origin} />
          <ProductAnalogsStock count={analog.stockCount} />
        </div>
        <div className="ml-auto flex flex-col items-end gap-1 @max-[235px]/footer:mr-auto @max-[235px]/footer:ml-0 @max-[235px]/footer:w-full @max-[235px]/footer:items-start">
          <ProductAnalogsPrice
            price={analog.price}
            className="text-base leading-6"
          />
          <ProductAnalogsDetails oem={analog.oem} />
        </div>
      </div>
    </article>
  );
}
