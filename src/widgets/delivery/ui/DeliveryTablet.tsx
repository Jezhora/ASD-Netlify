import Image from 'next/image';

import { deliveryTabletContent } from '../config/content';
import { DeliveryTabletContent } from './index';

export function DeliveryTablet() {
  return (
    <section className="relative hidden min-h-136 w-full items-center overflow-hidden md:flex lg:hidden">
      <Image
        src={deliveryTabletContent.imageSrc}
        alt=""
        fill
        sizes="(max-width: 767px) 0px, (min-width: 1024px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-deliveryGradient)]"
      />
      <div className="bg-appItemBackground absolute inset-0" />
      <div className="max-w-page relative z-10 mx-auto w-full px-20 py-20">
        <DeliveryTabletContent />
      </div>
    </section>
  );
}
