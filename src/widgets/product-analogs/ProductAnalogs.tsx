import { productAnalogs } from './config/content';
import { ProductAnalogsHeader, ProductAnalogsList } from './ui/index';

export function ProductAnalogs() {
  return (
    <section className="max-w-page mx-auto mt-10 flex w-full flex-col gap-3.5 px-4 pt-6 md:px-20 lg:mt-8 lg:gap-6 lg:px-16 lg:pt-0">
      <ProductAnalogsHeader />
      <ProductAnalogsList items={productAnalogs} />
    </section>
  );
}
