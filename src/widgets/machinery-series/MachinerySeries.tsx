import {
  MachinerySeriesGrid,
  MachinerySeriesHeader,
  MachinerySeriesMobile,
} from './ui';

export function MachinerySeries() {
  return (
    <section className="border-appBorderTabletSecondary borter-b bg-appPrimary w-full lg:hidden">
      <div className="max-w-page mx-auto flex w-full flex-col px-4 py-7 md:gap-8 md:px-20 md:py-14">
        <div className="hidden flex-col gap-8 md:flex">
          <MachinerySeriesHeader />
          <MachinerySeriesGrid />
        </div>
        <MachinerySeriesMobile />
      </div>
    </section>
  );
}
