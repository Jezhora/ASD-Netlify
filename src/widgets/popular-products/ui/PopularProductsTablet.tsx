import { PopularProductsTabletGrid, PopularProductsTabletHeader } from './index';

export function PopularProductsTablet() {
  return (
    <section className="hidden flex-col gap-8 px-20 md:flex lg:hidden">
      <PopularProductsTabletHeader />
      <PopularProductsTabletGrid />
    </section>
  );
}
