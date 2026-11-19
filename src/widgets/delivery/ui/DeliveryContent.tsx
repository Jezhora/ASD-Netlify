import { deliveryContent } from '../config/content';
import { DeliveryCatalogLink, DeliveryHighlights } from './index';

export function DeliveryContent() {
  return (
    <div className="relative z-10 flex max-w-2xl flex-col gap-5">
      <h2 className="text-appPrimary text-5xl leading-12 font-bold tracking-[1px]">
        {deliveryContent.title}
      </h2>
      <p className="text-appDeliveryDescriptionText tracking-0 max-w-xl text-lg leading-7">
        {deliveryContent.description}
      </p>
      <DeliveryHighlights />
      <DeliveryCatalogLink />
    </div>
  );
}
