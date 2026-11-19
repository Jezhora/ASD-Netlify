import Image from 'next/image';

import { deliveryMobileContent } from '../config/content';
import { DeliveryMobileContent } from './index';

export function DeliveryMobile() {
  return (
    <section className="relative flex overflow-hidden px-4 py-9 md:hidden">
      <Image
        src={deliveryMobileContent.imageSrc}
        alt=""
        fill
        sizes="(min-width: 768px) 0px, 100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,#181F23_0%,rgba(24,31,35,0.85)_50%,rgba(24,31,35,0.9)_100%)]"
      />
      <DeliveryMobileContent />
    </section>
  );
}
