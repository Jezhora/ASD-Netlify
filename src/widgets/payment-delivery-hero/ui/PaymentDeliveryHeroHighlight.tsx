import type { ReactNode } from 'react';

type PaymentDeliveryHeroHighlightProps = {
  icon: ReactNode;
  label: string;
};

export function PaymentDeliveryHeroHighlight({
  icon,
  label,
}: PaymentDeliveryHeroHighlightProps) {
  return (
    <li className="bg-appBorderMobile text-appDeliveryDescriptionText backdrop-backdropFilterCatalogHero inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs leading-4 font-medium">
      {icon}
      {label}
    </li>
  );
}
