'use client';

import { useRef } from 'react';

import { useHalfHeightOverlap } from './model/useHalfHeightOverlap';
import { CatalogBrandBarStatus, CatalogBrandBarTabs } from './ui';

type CatalogBrandBarProps = {
  activeId: string;
};

export function CatalogBrandBar({ activeId }: CatalogBrandBarProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const overlap = useHalfHeightOverlap(sectionRef);

  return (
    <section
      ref={sectionRef}
      style={{ marginTop: overlap ? -overlap : undefined }}
      className="relative z-10 w-full"
    >
      <div
        aria-hidden="true"
        className="bg-appCatalogBrandBarBackground pointer-events-none absolute inset-0"
      />
      <div className="max-w-page relative mx-auto w-full px-4 md:px-20 lg:px-16">
        <div className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowCatalogBrandBar shadow-shadowCatalogBrandBarSecondary rounded-tabletCard relative flex flex-col gap-3 border p-2.5 md:flex-row md:items-center md:justify-between">
          <CatalogBrandBarTabs activeId={activeId} />
          <CatalogBrandBarStatus />
        </div>
      </div>
    </section>
  );
}
