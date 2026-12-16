import type { LucideIcon } from 'lucide-react';

type PaymentDeliveryPointProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function PaymentDeliveryPoint({
  title,
  description,
  icon: Icon,
}: PaymentDeliveryPointProps) {
  return (
    <li className="flex items-start gap-3">
      <span className="bg-appLightBackground text-appCatalogAssuranceIcon rounded-sidebar flex size-9 shrink-0 items-center justify-center">
        <Icon
          aria-hidden="true"
          className="size-4"
        />
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-appTertiary text-sm leading-5 font-bold md:text-base">
          {title}
        </span>
        <span className="text-appFooterTabletText text-sm leading-5">
          {description}
        </span>
      </span>
    </li>
  );
}
