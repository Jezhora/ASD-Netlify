import { heroContent } from '../config/content';
import { HeroHighlights } from './HeroHighlights';
import { HeroSearch } from './HeroSearch';

export function HeroContent() {
  return (
    <div className="z-10 w-full px-8 pt-24 pb-28 text-center">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-3 pb-6">
          <p className="text-appPrimary/90 text-3xl leading-9 font-medium">
            {heroContent.eyebrow}
          </p>
          <h1 className="text-appPrimary text-8xl leading-24 font-extrabold tracking-[-2.4px]">
            {heroContent.title}
          </h1>
        </div>
        <p className="text-appPrimary/80 pb-10 text-xl leading-7">
          {heroContent.subtitle}
        </p>
        <div className="pb-8">
          <HeroSearch />
        </div>
        <HeroHighlights />
      </div>
    </div>
  );
}
