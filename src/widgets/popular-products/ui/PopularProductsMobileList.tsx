import {
  popularProductMobileOem,
  popularProductMobileStockLabel,
  popularProductPageHref,
  popularProducts,
  popularProductsMobileContent,
} from '../config/content';
import { ProductMobileCard } from './index';

export function PopularProductsMobileList() {
  return (
    <ul className="flex flex-col gap-3.5">
      {popularProducts.map((product) => {
        const oem = popularProductMobileOem(product);

        return (
          <li key={product.id}>
            <ProductMobileCard
              product={product}
              oemLabel={`${popularProductsMobileContent.oemLabel}: ${oem.join(' / ')}`}
              stockLabel={popularProductMobileStockLabel(product.mobileStock)}
              priceLabel={popularProductsMobileContent.priceLabel}
              detailsLabel={popularProductsMobileContent.detailsLabel}
              href={popularProductPageHref(oem[0])}
            />
          </li>
        );
      })}
    </ul>
  );
}
