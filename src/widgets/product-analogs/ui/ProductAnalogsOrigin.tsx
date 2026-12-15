import { Earth } from 'lucide-react';

type ProductAnalogsOriginProps = {
  origin: string;
  icon?: boolean;
};

export function ProductAnalogsOrigin({
  origin,
  icon = false,
}: ProductAnalogsOriginProps) {
  return (
    <p className="text-appFooterTabletText lg:text-appProductDetailsText flex items-center gap-1 text-xs leading-4 font-semibold lg:font-normal">
      {icon ? (
        <Earth
          aria-hidden="true"
          className="text-appCatalogAssuranceIcon size-3.5"
        />
      ) : null}
      {origin}
    </p>
  );
}
