import type { LucideIcon } from 'lucide-react';

type PaymentDeliveryReasonProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function PaymentDeliveryReason({
  title,
  description,
  icon: Icon,
}: PaymentDeliveryReasonProps) {
  return (
    <li className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full flex-col gap-3 border p-4 md:p-5">
      <span className="bg-appLightBackground text-appCatalogAssuranceIcon rounded-sidebar flex size-11 items-center justify-center">
        <Icon
          aria-hidden="true"
          className="size-5"
        />
      </span>
      <h3 className="text-appTertiary text-base leading-6 font-bold">{title}</h3>
      <p className="text-appFooterTabletText text-sm leading-5">{description}</p>
    </li>
  );
}
