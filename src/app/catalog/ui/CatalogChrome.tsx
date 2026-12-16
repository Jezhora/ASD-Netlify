'use client';

import { useSelectedLayoutSegment } from 'next/navigation';

import { CatalogBrandBar } from '@/widgets/catalog-brand-bar/CatalogBrandBar';
import { CatalogHero } from '@/widgets/catalog-hero/CatalogHero';
import { getCatalogBrand } from '@/widgets/catalog-hero/config/content';

export function CatalogChrome() {
  const brand = useSelectedLayoutSegment();
  const page = brand ? getCatalogBrand(brand) : undefined;

  if (!brand || !page) {
    return null;
  }

  return (
    <>
      <CatalogHero content={page.hero} />
      <CatalogBrandBar activeId={brand} />
    </>
  );
}
