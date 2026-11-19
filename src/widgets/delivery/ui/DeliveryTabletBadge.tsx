import { Truck } from 'lucide-react';

import { deliveryTabletContent } from '../config/content';

export function DeliveryTabletBadge() {
  return (
    <p className="border-appBrandBackground bg-appBorderMobile backdrop-blur-backdropFilterHeader text-appPrimary rounded-sidebar inline-flex w-fit items-center gap-2 border px-3 py-1 text-xs leading-4 font-semibold tracking-[0.6px] uppercase">
      <Truck
        aria-hidden="true"
        className="text-textLight size-3.5"
      />
      {deliveryTabletContent.eyebrow}
    </p>
  );
}
