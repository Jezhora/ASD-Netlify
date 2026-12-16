import Image from 'next/image';

import { deliveryContent } from './config/content';
import { DeliveryContent, DeliveryMobile, DeliveryTablet } from './ui';

export function Delivery() {
  return (
    <>
      <section className="relative hidden min-h-136 w-full items-center overflow-hidden lg:flex">
        <Image
          src={deliveryContent.imageSrc}
          alt=""
          fill
          sizes="(max-width: 1023px) 0px, 100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="bg-appSecondary absolute inset-0 opacity-20"
        />
        <div className="absolute inset-0 [background-image:var(--app-deliveryGradientSecondary)]" />
        <div className="max-w-page relative z-10 mx-auto w-full px-8 py-24">
          <DeliveryContent />
        </div>
      </section>
      <DeliveryTablet />
      <DeliveryMobile />
    </>
  );
}
