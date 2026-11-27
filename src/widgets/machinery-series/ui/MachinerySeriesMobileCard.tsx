import { machinerySeriesMobile } from '../config/content';
import { MachinerySeriesBrand } from './index';

type MachinerySeriesMobileCardProps = {
  series: (typeof machinerySeriesMobile)[number];
};

export function MachinerySeriesMobileCard({
  series,
}: MachinerySeriesMobileCardProps) {
  return (
    <article className="bg-appLightBackground rounded-footerMobile border-appBorderTabletSecondary flex h-full w-full flex-col gap-0.75 border p-3">
      <MachinerySeriesBrand
        name={series.name}
        nameClassName={series.nameClassName}
      />
      <ul className="text-appFooterBg flex flex-col text-sm leading-5 font-semibold md:font-normal">
        {series.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="text-appFooterTabletText mt-auto pt-[7.25px] pb-[0.75px] text-xs leading-4">
        {series.note}
      </p>
    </article>
  );
}
