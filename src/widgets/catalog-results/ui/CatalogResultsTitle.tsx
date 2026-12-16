type CatalogResultsTitleProps = {
  children: string;
};

export function CatalogResultsTitle({ children }: CatalogResultsTitleProps) {
  return (
    <h2 className="text-appTertiary text-lg leading-6 font-bold md:text-xl md:leading-7">
      {children}
    </h2>
  );
}
