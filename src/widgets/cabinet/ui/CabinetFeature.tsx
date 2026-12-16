import type { LucideIcon } from 'lucide-react';

type CabinetFeatureProps = {
  title: string;
  description?: string;
  icon: LucideIcon;
  variant?: 'card' | 'pill' | 'row';
};

export function CabinetFeature({
  title,
  description,
  icon: Icon,
  variant = 'card',
}: CabinetFeatureProps) {
  if (variant === 'row') {
    return (
      <article className="border-appBorderMobile bg-appClaasBackground rounded-footerMobile flex items-center gap-2.5 border p-2">
        <Icon
          aria-hidden="true"
          className="text-textLight size-4 shrink-0"
        />
        <h3 className="text-appPrimary text-[13px] leading-[19.5px]">{title}</h3>
      </article>
    );
  }

  if (variant === 'pill') {
    return (
      <article className="border-appItemBorder bg-appCabinetFeatureBackground rounded-sidebar flex items-center gap-1.5 border px-3 py-1.5">
        <Icon
          aria-hidden="true"
          className="text-textLight size-4 shrink-0"
        />
        <h3 className="text-appPrimary text-xs leading-4">{title}</h3>
      </article>
    );
  }

  return (
    <article className="backdrop-backdrop-filterHeader bg-appClaasBackground border-appBrandBackground rounded-image flex flex-col border p-4">
      <div className="mb-2 flex items-center gap-2.5">
        <Icon
          aria-hidden="true"
          className="text-textLight size-4 shrink-0"
        />
        <h3 className="text-appPrimary text-sm leading-5 font-bold">{title}</h3>
      </div>
      <p className="text-appCabinetFeatureText text-xs leading-[-19.5px]">
        {description}
      </p>
    </article>
  );
}
