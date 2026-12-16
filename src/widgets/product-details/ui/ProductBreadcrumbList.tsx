import type { ProductBreadcrumbItem as ProductBreadcrumbItemData } from '../config/content';
import { ProductBreadcrumbItem } from './ProductBreadcrumbItem';

type ProductBreadcrumbListProps = {
  items: readonly ProductBreadcrumbItemData[];
};

export function ProductBreadcrumbList({ items }: ProductBreadcrumbListProps) {
  return (
    <nav aria-label="Хлебные крошки">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs leading-4 font-semibold lg:gap-2 lg:text-sm lg:leading-5 lg:font-normal lg:tracking-[0.7px]">
        {items.map((item, index) => (
          <ProductBreadcrumbItem
            key={item.id}
            item={item}
            separator={index > 0}
          />
        ))}
      </ol>
    </nav>
  );
}
