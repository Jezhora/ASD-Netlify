import {
  PopularProductsMobileCatalog,
  PopularProductsMobileHeader,
  PopularProductsMobileList,
} from './index';

export function PopularProductsMobile() {
  return (
    <section className="flex flex-col gap-4 px-4 py-7 md:hidden">
      <PopularProductsMobileHeader />
      <PopularProductsMobileList />
      <PopularProductsMobileCatalog />
    </section>
  );
}
