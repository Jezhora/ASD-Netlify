import Link from 'next/link';

import type { ProductBreadcrumbItem as ProductBreadcrumbItemData } from '../config/content';
import { ProductBreadcrumbSeparator } from './ProductBreadcrumbSeparator';

type ProductBreadcrumbItemProps = {
  item: ProductBreadcrumbItemData;
  separator: boolean;
};

export function ProductBreadcrumbItem({
  item,
  separator,
}: ProductBreadcrumbItemProps) {
  return (
    <li className="inline-flex items-center gap-1.5 lg:gap-2">
      {separator ? <ProductBreadcrumbSeparator /> : null}
      {item.href ? (
        <Link
          href={item.href}
          className="text-appFooterTabletText lg:text-appProductDetailsText hover:text-appSecondary transition-colors"
        >
          {item.label}
        </Link>
      ) : (
        <span
          aria-current="page"
          className="text-appCatalogText"
        >
          {item.label}
        </span>
      )}
    </li>
  );
}
