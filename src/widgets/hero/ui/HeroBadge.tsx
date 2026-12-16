import { cn } from '@/shared/lib/shadcn/utils';

type HeroBadgeProps = {
  label: string;
  className?: string;
};

export function HeroBadge({ label, className }: HeroBadgeProps) {
  return (
    <p
      className={cn(
        'border-appItemBorder bg-appBorderMobile blur-backdropFilter text-appPrimary inline-flex items-center rounded-full border py-1 text-xs leading-4 font-medium tracking-wide',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="bg-appStatusText size-2 shrink-0 rounded-full"
      />
      {label}
    </p>
  );
}
