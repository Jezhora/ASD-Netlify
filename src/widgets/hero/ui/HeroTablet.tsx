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
        className="bg-appItemBackground absolute inset-0"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,31,35,0.95)_0%,rgba(24,31,35,0.8)_50%,rgba(24,31,35,0.4)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#181F23_0%,rgba(24,31,35,0)_50%,rgba(0,0,0,0.3)_100%)]" />
      <HeroTabletContent />
    </section>
  );
}
