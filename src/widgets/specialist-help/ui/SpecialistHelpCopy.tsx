import { specialistHelpContent } from '../config/content';

export function SpecialistHelpCopy() {
  return (
    <div className="flex max-w-xl flex-col gap-2">
      <p className="text-appSecondary text-sm leading-5 font-semibold">
        {specialistHelpContent.eyebrow}
      </p>
      <h2 className="text-textPrimary text-2xl leading-8 font-bold tracking-[-0.6px] md:text-3xl md:leading-9 lg:text-4xl lg:leading-10">
        {specialistHelpContent.title}
      </h2>
      <p className="text-textFooter text-sm leading-5 md:text-base md:leading-6">
        {specialistHelpContent.description}
      </p>
    </div>
  );
}
