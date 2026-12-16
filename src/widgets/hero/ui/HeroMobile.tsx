import Image from 'next/image';

import { heroMobileContent } from '../config/content';
import { HeroMobileContent } from './HeroMobileContent';

export function HeroMobile() {
  return (
    <section className="relative flex w-full items-center overflow-hidden md:hidden">
      <Image
        src={heroMobileContent.imageSrc}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 768px) 0px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="bg-appTertiary absolute inset-0 opacity-50"
      />
      <HeroMobileContent />
    </section>
  );
}
