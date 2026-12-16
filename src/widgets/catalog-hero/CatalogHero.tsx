import Image from 'next/image';

import type { CatalogHeroContent as CatalogHeroContentData } from './config/content';
import { CatalogHeroContent } from './ui';

type CatalogHeroProps = {
  content: CatalogHeroContentData;
};

export function CatalogHero({ content }: CatalogHeroProps) {
  return (
    <section className="relative flex w-full items-center overflow-hidden">
      <Image
        src={content.imageSrc}
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-catalogHeroGradient)]"
      />
      <div className="max-w-page relative z-10 mx-auto w-full px-4 pt-10 pb-24 md:px-20 md:pt-14 md:pb-20 lg:px-16 lg:pt-8 lg:pb-24">
        <CatalogHeroContent content={content} />
      </div>
    </section>
  );
}
