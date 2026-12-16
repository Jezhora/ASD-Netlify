import type { CatalogHeroContent as CatalogHeroContentData } from '../config/content';
import { CatalogHeroBreadcrumb } from './CatalogHeroBreadcrumb';
import { CatalogHeroHeading } from './CatalogHeroHeading';
import { CatalogHeroHighlights } from './CatalogHeroHighlights';
import { CatalogHeroSearch } from './CatalogHeroSearch';

type CatalogHeroContentProps = {
  content: CatalogHeroContentData;
};

export function CatalogHeroContent({ content }: CatalogHeroContentProps) {
  return (
    <div className="relative z-10 flex w-full flex-col items-start gap-3 lg:gap-6">
      <CatalogHeroBreadcrumb items={content.breadcrumbs} />
      <div className="flex w-full max-w-3xl flex-col items-start">
        <CatalogHeroHeading
          eyebrow={content.eyebrow}
          title={content.title}
        />
        <p className="text-appProductCardDescriptionText pt-2 text-base leading-6 md:pt-4 md:text-xl md:leading-7 lg:pt-6 lg:text-lg">
          {content.subtitle}
        </p>
        <p className="pt-2 text-base leading-6 text-transparent md:pt-4 lg:pt-6">
          {content.note}
        </p>
        <CatalogHeroSearch
          placeholder={content.searchPlaceholder}
          label={content.searchLabel}
          fieldLabel={content.searchFieldLabel}
          searchPath={content.searchPath}
        />
        <CatalogHeroHighlights items={content.highlights} />
      </div>
    </div>
  );
}
