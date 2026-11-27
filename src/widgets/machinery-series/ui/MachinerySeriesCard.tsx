import { machinerySeries } from '../config/content';
import { MachinerySeriesBrand } from './index';

type MachinerySeriesCardProps = {
  series: (typeof machinerySeries)[number];
};

export function MachinerySeriesCard({ series }: MachinerySeriesCardProps) {
  return (
    <article className="bg-appLightBackground rounded-footerMobile border-appBorderTabletSecondary flex h-full w-full flex-col gap-3 border p-4">
      <MachinerySeriesBrand
        name={series.name}
        nameClassName={series.nameClassName}
        {...('logoSrc' in series
          ? {
              logoSrc: series.logoSrc,
              logoWidth: series.logoWidth,
              logoHeight: series.logoHeight,
            }
          : {})}
      />
      <ul className="flex flex-col gap-1 text-xs leading-4">
        {series.lines.map((line, index) => (
          <li
            key={line}
            className={
              index === 0
                ? 'text-appFooterBg font-semibold'
                : 'text-appFooterTabletText font-normal'
            }
          >
            {line}
          </li>
        ))}
      </ul>
    </article>
  );
}
