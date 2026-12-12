import { catalogAssuranceItems } from './config/content';
import { CatalogAssuranceList } from './ui';

export function CatalogAssurance() {
  return (
    <section className="bg-appPrimary border-appBorderTabletSecondary mt-8 border-y px-4 py-6 md:px-20 md:py-8 lg:px-16 lg:py-12">
      <CatalogAssuranceList items={catalogAssuranceItems} />
    </section>
  );
}
