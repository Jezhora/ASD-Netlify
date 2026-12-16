type PopularProductsHeadingProps = {
  eyebrow: string;
  title: string;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  mark?: boolean;
};

export function PopularProductsHeading({
  eyebrow,
  title,
  className = 'flex flex-col gap-2 pt-2',
  eyebrowClassName = 'text-appSecondary text-xs leading-4 font-bold tracking-wide uppercase',
  titleClassName = 'text-appTertiary text-4xl leading-10 font-bold tracking-tight',
  mark = true,
}: PopularProductsHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        {mark ? <div className="bg-appSecondary h-1 w-2.5 rounded-full" /> : null}
        <p className={eyebrowClassName}>{eyebrow}</p>
      </div>
      <h2 className={titleClassName}>{title}</h2>
    </div>
  );
}
