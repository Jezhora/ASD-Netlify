import { notFound } from 'next/navigation';

import { CatalogAssurance } from '@/widgets/catalog-assurance/CatalogAssurance';
import { CatalogBrandBar } from '@/widgets/catalog-brand-bar/CatalogBrandBar';
import { CatalogHero } from '@/widgets/catalog-hero/CatalogHero';
import {
  catalogBrands,
  getCatalogBrand,
} from '@/widgets/catalog-hero/config/content';
import { CatalogProducts } from '@/widgets/catalog-products/CatalogProducts';
import { CatalogResults } from '@/widgets/catalog-results/CatalogResults';

type CatalogBrandPageProps = {
  params: Promise<{ brand: string }>;
  searchParams: Promise<{ oem?: string | string[] }>;
};

export function generateStaticParams() {
  return Object.keys(catalogBrands).map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: CatalogBrandPageProps) {
  const { brand } = await params;
  const page = getCatalogBrand(brand);

  if (!page) {
    return {};
  }

  return page.metadata;
}

export default async function CatalogBrandPage({
  params,
  searchParams,
}: CatalogBrandPageProps) {
  const { brand } = await params;
  const { oem } = await searchParams;
  const page = getCatalogBrand(brand);

  if (!page) {
    notFound();
  }

  const query = (Array.isArray(oem) ? oem[0] : oem)?.trim() ?? '';

  return (
    <main className="bg-appCatalogBackground flex flex-1 flex-col">
      <CatalogHero content={page.hero} />
      <CatalogBrandBar activeId={brand} />
      <CatalogResults
        group={page.group}
        query={query}
      />
      <CatalogProducts
        brand={brand}
        query={query}
      />
      <CatalogAssurance />
    </main>
  );
}
