import { Headset, Package, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { heroHighlights } from '../config/content';
import { HeroHighlight } from './HeroHighlight';

const tabletHighlightIcons = {
  stock: Package,
  delivery: Truck,
  help: Headset,
} as const satisfies Record<(typeof heroHighlights)[number]['id'], LucideIcon>;

export function HeroTabletHighlights() {
  return (
    <ul className="flex flex-wrap items-center justify-start gap-3 pt-9">
      {heroHighlights.map((item) => {
        const Icon = tabletHighlightIcons[item.id];

        return (
          <HeroHighlight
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
