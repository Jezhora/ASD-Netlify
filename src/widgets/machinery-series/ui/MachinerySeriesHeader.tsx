import { cn } from '@/shared/lib/shadcn/utils';

import { machinerySeriesContent } from '../config/content';

type MachinerySeriesHeaderProps = {
  eyebrow?: string;
  title?: string;
  note?: string;
  titleClassName?: string;
  headerClassName?: string;
};

export function MachinerySeriesHeader({
  eyebrow = machinerySeriesContent.eyebrow,
  title = machinerySeriesContent.title,
  note = machinerySeriesContent.note,
  titleClassName,
  headerClassName,
}: MachinerySeriesHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div
        className={cn(
          'flex flex-col gap-[6.5px] pt-[5.5px] font-bold',
          headerClassName,
        )}
      >
        <p className="text-appFooterTabletText text-xs leading-4 font-bold tracking-[0.6px] uppercase md:font-semibold">
          {eyebrow}
        </p>
        <h2
          className={cn(
            'text-appFooterBg text-xl leading-7 tracking-[-0.5px]',
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {note ? (
        <p className="text-appFooterTabletText text-xs leading-6 font-medium">
          {note}
        </p>
      ) : null}
    </div>
  );
}
