type ProductDetailsBadgeProps = {
  label: string;
};

export function ProductDetailsBadge({ label }: ProductDetailsBadgeProps) {
  return (
    <span className="bg-appFooterBg text-appPrimary shadow-shadowLight rounded-sidebar absolute top-4 right-4 z-10 hidden px-4 py-1.5 text-base leading-6 tracking-[0.8px] lg:inline">
      {label}
    </span>
  );
}
