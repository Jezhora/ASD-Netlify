import { BadgeCheck, ListFilter, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { CatalogHeroHighlightItem } from '../config/content';
import { CatalogHeroHighlight } from './CatalogHeroHighlight';

const highlightIcons = {
  stock: BadgeCheck,
  delivery: Truck,
  oem: ListFilter,
} as const satisfies Record<CatalogHeroHighlightItem['id'], LucideIcon>;

type CatalogHeroHighlightsProps = {
  items: readonly CatalogHeroHighlightItem[];
};

export function CatalogHeroHighlights({ items }: CatalogHeroHighlightsProps) {
  return (
    <ul className="flex flex-wrap items-center justify-start gap-2 pt-4 md:gap-3 md:pt-6">
      {items.map((item) => {
        const Icon = highlightIcons[item.id];

        return (
          <CatalogHeroHighlight
            key={item.id}
            label={item.label}
            icon={
              <Icon
                aria-hidden="true"
                className="text-textLight size-3.5 shrink-0"
              />
            }
          />
        );
      })}
    </ul>
  );
}
