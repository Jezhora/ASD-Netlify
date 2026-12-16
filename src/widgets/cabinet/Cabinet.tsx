import Image from 'next/image';

import { cabinetContent } from './config/content';
import {
  CabinetActions,
  CabinetFeatures,
  CabinetHeader,
  CabinetMobile,
  CabinetTablet,
} from './ui';

export function Cabinet() {
  return (
    <section className="relative w-full overflow-hidden">
      <Image
        src={cabinetContent.imageSrc}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-cabinetGradientMobile)] md:[background-image:var(--app-cabinetGradientSecondary)] lg:[background-image:var(--app-cabinetGradient)]"
      />
      <div className="md:bg-appItemBackground lg:bg-appSecondary absolute inset-0 lg:opacity-20" />
      <div className="max-w-page relative z-10 mx-auto w-full px-4 py-9 md:px-20 md:py-20 lg:px-8 lg:py-24">
        <div className="relative hidden max-w-3xl flex-col gap-5 lg:flex">
          <CabinetHeader />
          <CabinetFeatures />
          <CabinetActions />
        </div>
        <CabinetTablet />
        <CabinetMobile />
      </div>
    </section>
  );
}
