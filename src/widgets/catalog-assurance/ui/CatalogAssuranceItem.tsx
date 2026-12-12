import type { CatalogAssuranceItemData } from '../config/content';
import { CatalogAssuranceIcon } from './CatalogAssuranceIcon';

type CatalogAssuranceItemProps = {
  item: CatalogAssuranceItemData;
};

export function CatalogAssuranceItem({ item }: CatalogAssuranceItemProps) {
  return (
    <li className="flex items-start gap-4">
      <CatalogAssuranceIcon id={item.id} />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-appTertiary text-base leading-6 font-bold">
          {item.title}
        </p>
        <p className="text-appFooterTabletText text-xs leading-4">
          {item.description}
        </p>
      </div>
    </li>
  );
}
