import Image from 'next/image';

import { deliveryTabletContent } from '../config/content';
import { DeliveryTabletContent } from './index';

export function DeliveryTablet() {
  return (
    <section className="relative hidden min-h-136 items-center overflow-hidden px-20 py-20 md:flex lg:hidden">
      <Image
        src={deliveryTabletContent.imageSrc}
        alt=""
        fill
        sizes="(max-width: 767px) 0px, (min-width: 1024px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,#181f23_0%,rgba(24,31,35,0.7)_50%,#181f23_100%)]"
      />
      <div className="bg-appItemBackground absolute inset-0" />
      <DeliveryTabletContent />
    </section>
  );
}
