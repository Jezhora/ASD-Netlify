import { paymentDeliveryReasons, reasonsSection } from '../config/content';
import { PaymentDeliveryReason } from './PaymentDeliveryReason';
import { reasonIcons } from './reasonIcons';

export function PaymentDeliveryReasons() {
  return (
    <section
      id={reasonsSection.id}
      aria-labelledby="reasons-title"
      className="flex scroll-mt-6 flex-col gap-5"
    >
      <div className="flex max-w-3xl flex-col gap-2">
        <p className="text-appSecondary text-sm leading-5 font-semibold">
          {reasonsSection.eyebrow}
        </p>
        <h2
          id="reasons-title"
          className="text-textPrimary text-2xl leading-8 font-bold tracking-[-0.6px] md:text-4xl md:leading-10"
        >
          {reasonsSection.title}
        </h2>
        <p className="text-appFooterTabletText text-sm leading-5 md:text-base md:leading-6">
          {reasonsSection.description}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {paymentDeliveryReasons.map((reason) => (
          <PaymentDeliveryReason
            key={reason.id}
            title={reason.title}
            description={reason.description}
            icon={reasonIcons[reason.id]}
          />
        ))}
      </ul>
    </section>
  );
}
