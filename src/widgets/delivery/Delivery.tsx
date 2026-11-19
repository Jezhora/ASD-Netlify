import Image from 'next/image';

import { deliveryContent } from './config/content';
import { DeliveryContent, DeliveryMobile, DeliveryTablet } from './ui';

export function Delivery() {
  return (
    <>
      <section className="relative hidden min-h-136 items-center overflow-hidden px-8 py-24 lg:flex">
        <Image
          src={deliveryContent.imageSrc}
          alt=""
          fill
          sizes="(max-width: 1023px) 0px, (min-width: 1280px) 1280px, 100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="bg-appSecondary absolute inset-0 opacity-20"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.5)_50%,rgba(0,0,0,0.85)_100%)]" />
        <DeliveryContent />
      </section>
      <DeliveryTablet />
      <DeliveryMobile />
    </>
  );
}
