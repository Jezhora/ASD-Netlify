type ProductTitleProps = {
  oemLabel: string;
  oem: readonly string[];
  title: string;
};

export function ProductTitle({ oemLabel, oem, title }: ProductTitleProps) {
  return (
    <div className="flex flex-col gap-1 pt-3 pb-1">
      <p className="text-appProductCardText text-xs leading-4 font-semibold tracking-wide uppercase">
        {oemLabel}: {oem.join(' / ')}
      </p>
      <h3 className="text-appPrimary align-middle text-2xl leading-8 font-bold tracking-[-0.6px]">
        {title}
      </h3>
    </div>
  );
}
