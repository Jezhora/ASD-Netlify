type OrderStepProps = {
  step: number;
  title: string;
  description: string;
};

export function OrderStep({ step, title, description }: OrderStepProps) {
  return (
    <li className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full flex-col gap-3 border p-4 md:p-5">
      <span
        aria-hidden="true"
        className="bg-appSecondary text-appPrimary flex size-9 items-center justify-center rounded-full text-sm leading-5 font-bold"
      >
        {step}
      </span>
      <h3 className="text-appTertiary text-base leading-6 font-bold">{title}</h3>
      <p className="text-appFooterTabletText text-sm leading-5">{description}</p>
    </li>
  );
}
