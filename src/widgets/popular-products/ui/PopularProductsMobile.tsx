import {
  PopularProductsMobileCatalog,
  PopularProductsMobileHeader,
  PopularProductsMobileList,
} from './index';

export function PopularProductsMobile() {
  return (
    <section className="max-w-page mx-auto flex w-full flex-col gap-4 px-4 py-7 md:hidden">
      <PopularProductsMobileHeader />
      <PopularProductsMobileList />
      <PopularProductsMobileCatalog />
    </section>
  );
}
