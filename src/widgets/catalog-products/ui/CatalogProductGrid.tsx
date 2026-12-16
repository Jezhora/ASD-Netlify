import type { Product } from '@/entities/product';

import { CatalogProductCard } from './CatalogProductCard';

type CatalogProductGridProps = {
  products: readonly Product[];
};

export function CatalogProductGrid({ products }: CatalogProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4 xl:gap-6">
      {products.map((product) => (
        <li
          key={product.id}
          className="h-full"
        >
          <CatalogProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
