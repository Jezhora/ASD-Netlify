import { catalogResultsContent } from './config/content';
import { CatalogResultsSummary, CatalogResultsTitle } from './ui';

type CatalogResultsProps = {
  group: string;
  query: string;
};

export function CatalogResults({ group, query }: CatalogResultsProps) {
  return (
    <section className="max-w-page mx-auto w-full bg-transparent px-4 pt-8 pb-3 md:px-20 lg:px-16">
      <div className="border-appBorderTabletSecondary flex flex-col gap-0.5 border-b pb-4">
        <CatalogResultsTitle>
          {catalogResultsContent.title(query, group)}
        </CatalogResultsTitle>
        <CatalogResultsSummary>
          {catalogResultsContent.summary(group)}
        </CatalogResultsSummary>
      </div>
    </section>
  );
}
