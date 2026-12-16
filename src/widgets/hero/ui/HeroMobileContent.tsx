import { heroMobileContent } from '../config/content';
import { HeroMobileBadge } from './HeroMobileBadge';
import { HeroMobileHighlights } from './HeroMobileHighlights';
import { HeroMobileSearch } from './HeroMobileSearch';

export function HeroMobileContent() {
  return (
    <div className="relative z-10 flex w-full flex-col items-start px-4 pt-7 pb-8 text-left">
      <HeroMobileBadge />
      <h1 className="text-appPrimary flex flex-col gap-1 pb-1.5 text-[28px] leading-8.5 font-extrabold tracking-[-0.7px]">
        <span>{heroMobileContent.titleLead}</span>{' '}
        <span>{heroMobileContent.title}</span>
      </h1>
      <p className="text-appFooterMobileText pb-5 text-base leading-5.5">
        {heroMobileContent.subtitle}
      </p>
      <HeroMobileSearch />
      <HeroMobileHighlights />
    </div>
  );
}
