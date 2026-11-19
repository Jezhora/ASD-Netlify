import type { ReactNode } from 'react';

type DeliveryHighlightProps = {
  icon: ReactNode;
  label: string;
};

export function DeliveryHighlight({ icon, label }: DeliveryHighlightProps) {
  return (
    <li className="border-appBrandBackground bg-appItemBackground text-appPrimary backdrop-blur-backdropFilterHeader shadow-shadowLight rounded-image flex max-w-64 items-center gap-2.5 border px-4 py-3">
      {icon}
      <span className="text-sm leading-5 font-medium">{label}</span>
    </li>
  );
}
