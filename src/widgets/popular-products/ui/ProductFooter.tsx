import { ArrowPill } from '@/shared/ui/arrow-pill';

type ProductFooterProps = {
  countryLabel: string;
  country: string;
  detailsLabel: string;
  href: string;
  textClassName: string;
  iconClassName: string;
};

export function ProductFooter({
  countryLabel,
  country,
  detailsLabel,
  href,
  textClassName,
  iconClassName,
}: ProductFooterProps) {
  return (
    <div className="mt-auto flex items-end justify-between gap-3 pt-2">
      <p className="flex flex-col gap-0.5 pb-0.5">
        <span className="text-appProductCardText text-[11px] leading-4 font-medium uppercase">
          {countryLabel}
        </span>
        <span className="text-appPrimary text-sm leading-5 font-bold">
          {country}
        </span>
      </p>
      <ArrowPill
        href={href}
        className="px-4 py-2 font-bold"
        textClassName={textClassName}
        iconClassName={iconClassName}
      >
        {detailsLabel}
      </ArrowPill>
    </div>
  );
}
