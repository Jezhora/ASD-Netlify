type ProductTabletOemProps = {
  label: string;
};

export function ProductTabletOem({ label }: ProductTabletOemProps) {
  return (
    <p className="bg-appBorderMobile text-textLight rounded-sidebar px-3 py-1 text-xs leading-4 font-normal">
      {label}
    </p>
  );
}
