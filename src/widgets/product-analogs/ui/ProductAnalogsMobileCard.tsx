import type { ProductAnalog } from '../config/content';
import { ProductAnalogsDetails } from './ProductAnalogsDetails';
import { ProductAnalogsOem } from './ProductAnalogsOem';
import { ProductAnalogsOrigin } from './ProductAnalogsOrigin';
import { ProductAnalogsPrice } from './ProductAnalogsPrice';
import { ProductAnalogsStock } from './ProductAnalogsStock';

type ProductAnalogsMobileCardProps = {
  analog: ProductAnalog;
};

export function ProductAnalogsMobileCard({ analog }: ProductAnalogsMobileCardProps) {
  return (
    <article className="shadow-shadowLight rounded-input bg-appPrimary flex h-full flex-col p-4">
      <div className="flex items-center justify-between gap-3 pb-1">
        <ProductAnalogsOem oem={analog.oem} />
        <ProductAnalogsOrigin
          origin={analog.origin}
          icon
        />
      </div>
      <h3 className="text-appCatalogText pb-2 text-xl leading-7 font-semibold whitespace-pre-line">
        {analog.title}
      </h3>
      <ProductAnalogsStock
        count={analog.stockCount}
        plain
      />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <ProductAnalogsPrice
          price={analog.price}
          className="text-2xl leading-8"
        />
        <ProductAnalogsDetails
          oem={analog.oem}
          className="ml-auto"
        />
      </div>
    </article>
  );
}
