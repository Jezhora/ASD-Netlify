import Image from 'next/image';

import { heroTabletContent } from '../config/content';
import { HeroTabletContent } from './HeroTabletContent';

export function HeroTablet() {
  return (
    <section className="relative hidden min-h-136 w-full items-center overflow-hidden md:flex lg:hidden">
      <Image
        src={heroTabletContent.imageSrc}
        alt=""
        fill
        sizes="(max-width: 767px) 0px, (min-width: 1024px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="bg-appItemBackground absolute inset-0"
      />
      <div className="absolute inset-0 [background-image:var(--app-heroGradientTertiary)]" />
      <div className="absolute inset-0 [background-image:var(--app-heroGradientQuaternary)]" />
      <div className="max-w-page relative z-10 mx-auto w-full px-16 py-8">
        <HeroTabletContent />
      </div>
    </section>
  );
}
