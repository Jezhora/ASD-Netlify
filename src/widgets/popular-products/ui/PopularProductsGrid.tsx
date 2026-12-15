import {
  popularProductLabels,
  popularProductPageHref,
  popularProducts,
} from '../config/content';
import { ProductCard } from './index';

export function PopularProductsGrid() {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {popularProducts.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            labels={popularProductLabels}
            href={popularProductPageHref(product.oem[0])}
          />
        </li>
      ))}
    </ul>
  );
}
