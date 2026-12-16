type ProductTabletStockProps = {
  label: string;
};

export function ProductTabletStock({ label }: ProductTabletStockProps) {
  return (
    <p className="text-appStatusCardText inline-flex items-center gap-1.5 text-xs leading-4">
      <span
        aria-hidden="true"
        className="bg-appStatusText rounded-sidebar size-2 shrink-0"
      />
      {label}
    </p>
  );
}
