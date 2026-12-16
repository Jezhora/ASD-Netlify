import Image from 'next/image';

import { paymentDeliveryHero } from './config/content';
import { PaymentDeliveryHeroContent } from './ui';

export function PaymentDeliveryHero() {
  return (
    <section className="relative flex w-full items-center overflow-hidden px-4 pt-10 pb-10 md:px-20 md:pt-14 md:pb-12 lg:px-16 lg:pt-8 lg:pb-14">
      <Image
        src={paymentDeliveryHero.imageSrc}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 1280px) 1280px, 100vw"
        className="object-cover object-[68%_center] md:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-catalogHeroGradient)]"
      />
      <PaymentDeliveryHeroContent />
    </section>
  );
}
