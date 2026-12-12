import type { CatalogAssuranceId } from '../config/content';
import { catalogAssuranceIcons } from './catalogAssuranceIcons';

type CatalogAssuranceIconProps = {
  id: CatalogAssuranceId;
};

export function CatalogAssuranceIcon({ id }: CatalogAssuranceIconProps) {
  const Icon = catalogAssuranceIcons[id];

  return (
    <span className="bg-appButtonLight text-appCatalogAssuranceIcon rounded-highlight flex size-12 shrink-0 items-center justify-center">
      <Icon
        aria-hidden="true"
        className="size-5"
      />
    </span>
  );
}
