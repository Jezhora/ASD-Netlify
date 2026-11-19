import { cn } from '@/shared/lib/shadcn/utils';

const deliveryMobileBadgeClassName = {
  solid: 'bg-textLight text-appStatusCardTextSecondary pb-[6.5px] font-bold',
  outline:
    'border-appItemBorder bg-appBrandBackground text-appPrimary border pb-[4.5px]',
} as const;

type DeliveryMobileBadgeProps = {
  label: string;
  tone: keyof typeof deliveryMobileBadgeClassName;
};

export function DeliveryMobileBadge({ label, tone }: DeliveryMobileBadgeProps) {
  return (
    <li
      className={cn(
        'rounded-sidebar inline-flex items-center px-3 pt-0.75 text-[11px] leading-4',
        deliveryMobileBadgeClassName[tone],
      )}
    >
      {label}
    </li>
  );
}
