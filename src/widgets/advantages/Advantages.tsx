import { AdvantagesGrid, AdvantagesHeader } from './ui';

export function Advantages() {
  return (
    <section className="md:bg-appLightBackground w-full lg:bg-transparent">
      <div className="max-w-page mx-auto w-full px-4 py-8 md:px-14 md:py-16 lg:px-8 lg:py-0">
        <div className="lg:shadow-shadowSoft flex flex-col gap-5 md:gap-10 md:px-6 lg:gap-14 lg:rounded-[44.8px] lg:p-16">
          <AdvantagesHeader />
          <AdvantagesGrid />
        </div>
      </div>
    </section>
  );
}
