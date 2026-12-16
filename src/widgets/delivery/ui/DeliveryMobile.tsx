import Image from 'next/image';

import { deliveryMobileContent } from '../config/content';
import { DeliveryMobileContent } from './index';

export function DeliveryMobile() {
  return (
    <section className="relative flex w-full overflow-hidden md:hidden">
      <Image
        src={deliveryMobileContent.imageSrc}
        alt=""
        fill
        sizes="(min-width: 768px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-deliveryGradientTertiary)]"
      />
      <div className="max-w-page relative z-10 mx-auto w-full px-4 py-9">
        <DeliveryMobileContent />
      </div>
    </section>
  );
}
