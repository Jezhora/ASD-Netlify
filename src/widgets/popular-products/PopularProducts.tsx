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
        className="max-w-page mx-auto hidden w-full flex-col gap-10 px-8 lg:flex"
      >
        <PopularProductsHeader />
        <PopularProductsGrid />
      </section>
      <PopularProductsTablet />
      <PopularProductsMobile />
    </>
  );
}
