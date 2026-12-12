type CatalogResultsSummaryProps = {
  children: string;
};

export function CatalogResultsSummary({ children }: CatalogResultsSummaryProps) {
  return <p className="text-appFooterTabletText text-xs leading-4">{children}</p>;
}
