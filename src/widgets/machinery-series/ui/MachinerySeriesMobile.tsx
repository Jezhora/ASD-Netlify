import { machinerySeriesContent, machinerySeriesMobile } from '../config/content';
import { MachinerySeriesHeader, MachinerySeriesMobileCard } from './index';

export function MachinerySeriesMobile() {
  return (
    <div className="flex flex-col gap-4 md:hidden">
      <MachinerySeriesHeader
        eyebrow={machinerySeriesContent.eyebrowMobile}
        title={machinerySeriesContent.titleMobile}
        note=""
        titleClassName="text-[22px] leading-[30px] tracking-0"
        headerClassName="gap-[2.5px]"
      />
      <ul className="grid grid-cols-2 gap-2.5 md:gap-3">
        {machinerySeriesMobile.map((series) => (
          <li
            key={series.id}
            className="flex"
          >
            <MachinerySeriesMobileCard series={series} />
          </li>
        ))}
      </ul>
    </div>
  );
}
