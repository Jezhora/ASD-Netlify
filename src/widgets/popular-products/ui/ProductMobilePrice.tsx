type ProductMobilePriceProps = {
  label: string;
  price: string;
};

export function ProductMobilePrice({ label, price }: ProductMobilePriceProps) {
  return (
    <p className="flex flex-col">
      <span className="text-appFooterMobileText text-[11px] leading-[16.5px]">
        {label}
      </span>
      <span className="text-appPrimary text-xl leading-7 font-extrabold">
        {price}
      </span>
    </p>
  );
}
