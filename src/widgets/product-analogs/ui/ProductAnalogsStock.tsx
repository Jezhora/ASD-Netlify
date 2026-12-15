import { productAnalogsContent } from '../config/content';

type ProductAnalogsStockProps = {
  count: number;
  plain?: boolean;
};

export function ProductAnalogsStock({
  count,
  plain = false,
}: ProductAnalogsStockProps) {
  return (
    <p
      className={
        plain
          ? 'text-appCatalogAssuranceIcon flex items-center gap-2 pb-3 text-xs leading-4 font-semibold'
          : 'border-appProductDetailsTextSecondary bg-appProductDetailsBackground text-appCatalogText rounded-sidebar flex items-center gap-1.5 border px-2.5 py-0.5 text-xs leading-4'
      }
    >
      <span
        aria-hidden="true"
        className="bg-appCatalogAssuranceIcon size-2 shrink-0 rounded-full"
      />
      {productAnalogsContent.stock} {count} {productAnalogsContent.pieces}
    </p>
  );
}
