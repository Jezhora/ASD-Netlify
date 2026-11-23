import { cn } from '@/shared/lib/shadcn/utils';

import { cabinetContent } from '../config/content';

type CabinetHeaderProps = {
  description?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function CabinetHeader({
  description = cabinetContent.description,
  className,
  titleClassName,
  descriptionClassName,
}: CabinetHeaderProps) {
  return (
    <div className={cn('flex max-w-3xl flex-col md:gap-4 lg:gap-5', className)}>
      <h2
        className={cn(
          'text-appPrimary text-5xl leading-12 font-bold tracking-[-1.2px]',
          titleClassName,
        )}
      >
        {cabinetContent.title}
      </h2>
      <p
        className={cn(
          'text-appPrimary max-w-2xl text-lg leading-7 opacity-90',
          descriptionClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
}
