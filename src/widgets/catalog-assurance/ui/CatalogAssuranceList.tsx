import type { CatalogAssuranceItemData } from '../config/content';
import { CatalogAssuranceItem } from './CatalogAssuranceItem';

type CatalogAssuranceListProps = {
  items: readonly CatalogAssuranceItemData[];
};

export function CatalogAssuranceList({ items }: CatalogAssuranceListProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
      {items.map((item) => (
        <CatalogAssuranceItem
          key={item.id}
          item={item}
        />
      ))}
    </ul>
  );
}
