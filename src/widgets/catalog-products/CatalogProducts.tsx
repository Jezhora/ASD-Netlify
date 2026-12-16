import { catalogProductLabels, getCatalogProducts } from './config/content';
import { filterCatalogProducts } from './model/filterCatalogProducts';
import { CatalogProductGrid } from './ui';

type CatalogProductsProps = {
  brand: string;
  query: string;
};

export function CatalogProducts({ brand, query }: CatalogProductsProps) {
  const products = filterCatalogProducts(getCatalogProducts(brand), query);

  return (
    <section className="max-w-page mx-auto w-full bg-transparent px-4 py-6 md:px-20 md:py-8 lg:px-16">
      {products.length > 0 ? (
        <CatalogProductGrid products={products} />
      ) : (
        <p className="text-textFooter text-sm leading-5">
          {catalogProductLabels.empty}
        </p>
      )}
    </section>
  );
}
