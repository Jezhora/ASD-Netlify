import { advantagesContent } from '../config/content';

export function AdvantagesEyebrow() {
  return (
    <p className="text-appSecondary md:text-appFooterTabletText lg:text-appSecondary flex items-center justify-center gap-2 text-xs leading-4 font-bold tracking-[0.6px] uppercase md:tracking-[1.2px] lg:tracking-[1.2px]">
      <span
        aria-hidden="true"
        className="bg-appSecondary hidden h-1 w-2.5 rounded-full lg:block"
      />
      <span className="md:hidden">{advantagesContent.eyebrowMobile}</span>
      <span className="hidden md:inline lg:hidden">
        {advantagesContent.eyebrowTablet}
      </span>
      <span className="hidden lg:inline">{advantagesContent.eyebrow}</span>
    </p>
  );
}
