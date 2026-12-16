import { Landmark, Truck, Users, Warehouse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { PaymentDeliveryHeroHighlightItem } from '../config/content';
import { PaymentDeliveryHeroHighlight } from './PaymentDeliveryHeroHighlight';

const highlightIcons = {
  audience: Users,
  vat: Landmark,
  terminal: Truck,
  warehouse: Warehouse,
} as const satisfies Record<PaymentDeliveryHeroHighlightItem['id'], LucideIcon>;

type PaymentDeliveryHeroHighlightsProps = {
  items: readonly PaymentDeliveryHeroHighlightItem[];
};

export function PaymentDeliveryHeroHighlights({
  items,
}: PaymentDeliveryHeroHighlightsProps) {
  return (
    <ul className="flex flex-wrap items-center justify-start gap-2 pt-4 md:gap-3 md:pt-6">
      {items.map((item) => {
        const Icon = highlightIcons[item.id];

        return (
          <PaymentDeliveryHeroHighlight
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
