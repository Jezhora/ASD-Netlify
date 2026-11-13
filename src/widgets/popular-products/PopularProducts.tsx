import {
  PopularProductsGrid,
  PopularProductsHeader,
  PopularProductsMobile,
  PopularProductsTablet,
} from './ui';

export function PopularProducts() {
  return (
    <>
      <section
        id="popular-products"
        className="hidden flex-col gap-10 px-8 lg:flex"
      >
        <PopularProductsHeader />
        <PopularProductsGrid />
      </section>
      <PopularProductsTablet />
      <PopularProductsMobile />
    </>
  );
}
