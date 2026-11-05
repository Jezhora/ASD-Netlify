import { heroTabletContent } from '../config/content';
import { HeroSearch } from './HeroSearch';
import { HeroTabletBadge } from './HeroTabletBadge';
import { HeroTabletHighlights } from './HeroTabletHighlights';

export function HeroTabletContent() {
  return (
    <div className="relative z-10 flex w-full flex-col items-start gap-1 px-6 py-16 text-left">
      <HeroTabletBadge />
      <h1 className="text-appPrimary flex flex-col gap-1 pt-3">
        <span className="text-[44px] leading-13 tracking-tight">
          {heroTabletContent.titleLead}
        </span>{' '}
        <span className="shadow-shadowLight text-[44px] leading-13 font-extrabold">
          {heroTabletContent.title}
        </span>
      </h1>
      <p className="text-appFooterMobileText max-w-140 pb-7 text-lg leading-7">
        {heroTabletContent.subtitle}
      </p>
      <div className="w-full">
        <HeroSearch />
      </div>
      <HeroTabletHighlights />
    </div>
  );
}
