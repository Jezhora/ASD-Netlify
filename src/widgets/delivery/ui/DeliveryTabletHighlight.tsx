import type { ReactNode } from 'react';

type DeliveryTabletHighlightProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export function DeliveryTabletHighlight({
  icon,
  title,
  description,
}: DeliveryTabletHighlightProps) {
  return (
    <li className="border-appBrandBackground bg-appHighlightBackground backdrop-blur-backdropFilterHeader rounded-highlight flex flex-col gap-1 border p-3.5">
      <p className="text-textLight font-sbold flex items-center gap-1.5 text-base leading-6">
        {icon}
        {title}
      </p>
      <p className="text-appFooterMobileText text-xs leading-4">{description}</p>
    </li>
  );
}
