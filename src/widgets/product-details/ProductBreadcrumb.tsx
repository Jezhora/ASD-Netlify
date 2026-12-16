import { type ProductDetailsData, getProductBreadcrumbs } from './config/content';
import { ProductBreadcrumbList } from './ui/index';

type ProductBreadcrumbProps = {
  product: ProductDetailsData;
};

export function ProductBreadcrumb({ product }: ProductBreadcrumbProps) {
  return (
    <section className="max-w-page mx-auto w-full px-4 py-3 md:px-20 lg:px-16 lg:pt-0 lg:pb-8">
      <ProductBreadcrumbList items={getProductBreadcrumbs(product)} />
    </section>
  );
}
