import type { Product } from '@/entities/product';

export function filterCatalogProducts(products: readonly Product[], query: string) {
  const normalized = query.replace(/\s/g, '').toLowerCase();

  if (!normalized) {
    return products;
  }

  return products.filter((product) =>
    product.oem.replace(/\s/g, '').toLowerCase().includes(normalized),
  );
}
