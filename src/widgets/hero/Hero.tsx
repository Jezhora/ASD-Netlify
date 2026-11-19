import Image from 'next/image';

import { heroContent } from './config/content';
import { HeroContent, HeroMobile, HeroScrollButton, HeroTablet } from './ui';

export function Hero() {
  return (
    <>
      <section
        id="hero"
        className="relative hidden w-full flex-col items-center justify-center gap-6 overflow-hidden lg:flex"
      >
        <Image
          src={heroContent.imageSrc}
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,40,34,0.45)_0%,rgba(12,40,34,0.75)_100%)]"
        />
        <HeroContent />
        <div className="z-10 flex w-full justify-center pb-12">
          <HeroScrollButton />
        </div>
      </section>
      <HeroTablet />
      <HeroMobile />
    </>
  );
}
