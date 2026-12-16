import { catalogAssuranceItems } from './config';
import { CatalogAssuranceList } from './ui/index';

export function CatalogAssurance() {
  return (
    <section className="bg-appPrimary border-appBorderTabletSecondary mt-8 w-full border-y">
      <div className="max-w-page mx-auto w-full px-4 py-6 md:px-20 md:py-8 lg:px-16 lg:py-12">
        <CatalogAssuranceList items={catalogAssuranceItems} />
      </div>
    </section>
  );
}
