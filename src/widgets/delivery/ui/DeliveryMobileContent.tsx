import { deliveryMobileContent } from '../config/content';
import {
  DeliveryCatalogLink,
  DeliveryMobileBadges,
  DeliveryMobileStats,
} from './index';

export function DeliveryMobileContent() {
  return (
    <div className="relative z-10 flex flex-col">
      <DeliveryMobileBadges />
      <h2 className="text-appPrimary tracking-0 mb-2.5 text-[26px] leading-8 font-extrabold">
        <span className="block">{deliveryMobileContent.titleLines[0]}</span>{' '}
        <span className="block">{deliveryMobileContent.titleLines[1]}</span>
      </h2>
      <p className="text-appFooterMobileText mb-5 text-base leading-6.5">
        {deliveryMobileContent.description}
      </p>
      <DeliveryMobileStats />
      <DeliveryCatalogLink
        iconCircle={false}
        className="w-full px-4 py-3.5"
      />
    </div>
  );
}
