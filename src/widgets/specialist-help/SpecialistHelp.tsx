import { SpecialistHelpActions, SpecialistHelpCopy } from './ui';

export function SpecialistHelp() {
  return (
    <section className="bg-appLightBackground w-full">
      <div className="max-w-page mx-auto w-full px-4 py-10 md:px-20 md:py-14 lg:px-8 lg:py-16">
        <div className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex flex-col gap-6 border p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8 lg:p-10">
          <SpecialistHelpCopy />
          <SpecialistHelpActions />
        </div>
      </div>
    </section>
  );
}
