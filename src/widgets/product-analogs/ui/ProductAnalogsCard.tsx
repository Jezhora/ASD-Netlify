import type { ProductAnalog } from '../config/content';
import { ProductAnalogsDesktopCard } from './ProductAnalogsDesktopCard';
import { ProductAnalogsMobileCard } from './ProductAnalogsMobileCard';

type ProductAnalogsCardProps = {
  analog: ProductAnalog;
};

export function ProductAnalogsCard({ analog }: ProductAnalogsCardProps) {
  return (
    <>
      <div className="h-full md:hidden">
        <ProductAnalogsMobileCard analog={analog} />
      </div>
      <div className="hidden h-full md:block">
        <ProductAnalogsDesktopCard analog={analog} />
      </div>
    </>
  );
}
