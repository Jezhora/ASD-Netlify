import {
  popularProductPageHref,
  popularProductStockLabel,
  popularProducts,
  popularProductsTabletContent,
} from '../config/content';
import { ProductTabletCard } from './index';

export function PopularProductsTabletGrid() {
  return (
    <ul className="grid grid-cols-2 gap-5">
      {popularProducts.map((product) => (
        <li key={product.id}>
          <ProductTabletCard
            product={product}
            oemLabel={`${popularProductsTabletContent.oemPrefix}${product.tabletOem}`}
            vatLabel={popularProductsTabletContent.vatLabel}
            stockLabel={popularProductStockLabel(product.stockCount)}
            detailsLabel={popularProductsTabletContent.detailsLabel}
            href={popularProductPageHref(product.tabletOem)}
          />
        </li>
      ))}
    </ul>
  );
}
