type ProductTabletPriceProps = {
  price: string;
  vatLabel: string;
};

export function ProductTabletPrice({ price, vatLabel }: ProductTabletPriceProps) {
  return (
    <p>
      <span className="text-appPrimary text-xl leading-7 font-extrabold">
        {price}
      </span>
      <span className="text-appProductCardPriceText text-xs leading-4">
        {vatLabel}
      </span>
    </p>
  );
}
