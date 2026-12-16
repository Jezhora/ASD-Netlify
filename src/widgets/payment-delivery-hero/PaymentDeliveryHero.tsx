import Image from 'next/image';

import { paymentDeliveryHero } from './config/content';
import { PaymentDeliveryHeroContent } from './ui';

export function PaymentDeliveryHero() {
  return (
    <section className="relative flex w-full items-center overflow-hidden">
      <Image
        src={paymentDeliveryHero.imageSrc}
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover object-[68%_center] md:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-catalogHeroGradient)]"
      />
      <div className="max-w-page relative z-10 mx-auto w-full px-4 pt-10 pb-10 md:px-20 md:pt-14 md:pb-12 lg:px-16 lg:pt-8 lg:pb-14">
        <PaymentDeliveryHeroContent />
      </div>
    </section>
  );
}
