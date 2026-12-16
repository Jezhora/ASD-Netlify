import type { LucideIcon } from 'lucide-react';

import type { PaymentDeliveryTermsSection } from '../config/content';
import { PaymentDeliveryPoint } from './PaymentDeliveryPoint';

type PaymentDeliveryTermsProps = {
  section: PaymentDeliveryTermsSection;
  icons: Record<string, LucideIcon>;
};

export function PaymentDeliveryTerms({ section, icons }: PaymentDeliveryTermsProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full scroll-mt-6 flex-col gap-5 border p-5 md:p-6"
    >
      <div className="flex flex-col gap-2">
        <p className="text-appSecondary text-sm leading-5 font-semibold">
          {section.eyebrow}
        </p>
        <h2
          id={`${section.id}-title`}
          className="text-textPrimary text-2xl leading-8 font-bold tracking-[-0.4px] md:text-3xl md:leading-9"
        >
          {section.title}
        </h2>
        <p className="text-appFooterTabletText text-sm leading-5 md:text-base md:leading-6">
          {section.description}
        </p>
      </div>
      <ul className="flex flex-col gap-4">
        {section.items.map((item) => (
          <PaymentDeliveryPoint
            key={item.id}
            title={item.title}
            description={item.description}
            icon={icons[item.id]}
          />
        ))}
      </ul>
      <p className="bg-appLightBackground text-appCatalogText rounded-sidebar mt-auto px-4 py-3 text-sm leading-5">
        {section.note}
      </p>
    </section>
  );
}
