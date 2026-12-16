import { paymentDeliveryHero } from '../config/content';
import { PaymentDeliveryHeroBreadcrumb } from './PaymentDeliveryHeroBreadcrumb';
import { PaymentDeliveryHeroHeading } from './PaymentDeliveryHeroHeading';
import { PaymentDeliveryHeroHighlights } from './PaymentDeliveryHeroHighlights';

export function PaymentDeliveryHeroContent() {
  return (
    <div className="relative z-10 flex w-full flex-col items-start gap-3 lg:gap-6">
      <PaymentDeliveryHeroBreadcrumb items={paymentDeliveryHero.breadcrumbs} />
      <div className="flex w-full max-w-3xl flex-col items-start">
        <PaymentDeliveryHeroHeading
          eyebrow={paymentDeliveryHero.eyebrow}
          title={paymentDeliveryHero.title}
        />
        <p className="text-appProductCardDescriptionText max-w-2xl pt-2 text-base leading-6 md:pt-4 md:text-xl md:leading-7 lg:pt-6 lg:text-lg">
          {paymentDeliveryHero.subtitle}
        </p>
        <PaymentDeliveryHeroHighlights items={paymentDeliveryHero.highlights} />
      </div>
    </div>
  );
}
