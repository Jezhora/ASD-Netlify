import Image from 'next/image';

import { notFoundContent } from './config/content';
import {
  NotFoundActions,
  NotFoundBadge,
  NotFoundHeading,
  NotFoundHints,
} from './ui';

export function NotFoundScreen() {
  return (
    <>
      <section className="relative flex w-full flex-1 items-center overflow-hidden">
        <Image
          src={notFoundContent.imageSrc}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 [background-image:var(--app-heroGradientTertiary)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 [background-image:var(--app-heroGradientSecondary)]"
        />
        <div className="max-w-page relative z-10 mx-auto w-full px-4 pt-10 pb-16 md:px-20 md:pt-16 md:pb-20 lg:px-16 lg:pt-20 lg:pb-24">
          <div className="relative z-10 flex w-full max-w-3xl flex-col items-start gap-5 md:gap-6">
            <NotFoundBadge />
            <NotFoundHeading />
            <NotFoundActions />
          </div>
        </div>
      </section>
      <NotFoundHints />
    </>
  );
}
