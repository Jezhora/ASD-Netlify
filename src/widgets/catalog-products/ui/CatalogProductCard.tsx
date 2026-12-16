import { type Product, ProductCard } from '@/entities/product';

import { CatalogProductAction } from './CatalogProductAction';

type CatalogProductCardProps = {
  product: Product;
};

export function CatalogProductCard({ product }: CatalogProductCardProps) {
  return (
    <ProductCard
      product={product}
      action={<CatalogProductAction product={product} />}
    />
  );
}
