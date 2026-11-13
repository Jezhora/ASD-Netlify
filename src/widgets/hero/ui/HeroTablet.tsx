import Image from 'next/image';

import { heroTabletContent } from '../config/content';
import { HeroTabletContent } from './HeroTabletContent';

export function HeroTablet() {
  return (
    <section className="relative hidden min-h-136 items-center overflow-hidden px-16 py-8 md:flex lg:hidden">
      <Image
        src={heroTabletContent.imageSrc}
        alt=""
        fill
        sizes="(max-width: 767px) 0px, (min-width: 1024px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="bg-appTertiary absolute inset-0 opacity-30"
      />
      <HeroTabletContent />
    </section>
  );
}
