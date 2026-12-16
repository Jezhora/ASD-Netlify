import { deliveryTabletContent } from '../config/content';
import {
  DeliveryCatalogLink,
  DeliveryTabletBadge,
  DeliveryTabletHighlights,
} from './index';

export function DeliveryTabletContent() {
  return (
    <div className="relative z-10 flex max-w-155 flex-col gap-[14.8px]">
      <DeliveryTabletBadge />
      <h2 className="text-appPrimary pt-[1.2px] text-3xl leading-9.5 font-extrabold tracking-tight">
        <span className="block">{deliveryTabletContent.titleLines[0]}</span>{' '}
        <span className="block">{deliveryTabletContent.titleLines[1]}</span>
      </h2>
      <p className="text-appFooterMobileText text-sm leading-[22.75px]">
        {deliveryTabletContent.description}
      </p>
      <DeliveryTabletHighlights />
      <DeliveryCatalogLink iconCircle={false} />
    </div>
  );
}
