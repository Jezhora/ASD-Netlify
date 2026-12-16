import { PopularProductsTabletGrid, PopularProductsTabletHeader } from './index';

export function PopularProductsTablet() {
  return (
    <section className="max-w-page mx-auto hidden w-full flex-col gap-8 px-20 py-16 md:flex lg:hidden">
      <PopularProductsTabletHeader />
      <PopularProductsTabletGrid />
    </section>
  );
}
