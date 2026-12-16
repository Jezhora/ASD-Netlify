import { advantagesContent } from '../config/content';
import { AdvantagesEyebrow } from './index';

export function AdvantagesHeader() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-1 pt-[5.5px] text-center md:gap-[6.5px] lg:max-w-3xl lg:gap-2 lg:pt-0">
      <AdvantagesEyebrow />
      <h2 className="text-appFooterBg lg:text-textPrimary pt-[2.5px] text-2xl leading-8 font-bold tracking-[-0.6px] md:pt-0 lg:text-5xl lg:leading-12 lg:tracking-[-1.2px]">
        {advantagesContent.title}
      </h2>
      <p className="text-appFooterTabletText lg:text-textAdvantages text-sm leading-5 md:pt-[1.5px] lg:max-w-3xl lg:pt-2 lg:text-lg lg:leading-7">
        <span className="md:hidden">{advantagesContent.descriptionMobile}</span>
        <span className="hidden md:inline lg:hidden">
          {advantagesContent.descriptionTablet}
        </span>
        <span className="hidden lg:inline">{advantagesContent.description}</span>
      </p>
    </div>
  );
}
