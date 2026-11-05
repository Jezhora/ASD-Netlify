import { Headset, Package, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { heroMobileHighlights } from '../config/content';
import { HeroHighlight } from './HeroHighlight';

const mobileHighlightIcons = {
  stock: Package,
  delivery: Truck,
  help: Headset,
} as const satisfies Record<(typeof heroMobileHighlights)[number]['id'], LucideIcon>;

export function HeroMobileHighlights() {
  return (
    <ul className="flex flex-wrap items-center justify-start gap-2 pt-4">
      {heroMobileHighlights.map((item) => {
        const Icon = mobileHighlightIcons[item.id];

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
