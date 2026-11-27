import Image from 'next/image';

import { cn } from '@/shared/lib/shadcn/utils';

type MachinerySeriesBrandProps = {
  name: string;
  nameClassName: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
};

export function MachinerySeriesBrand({
  name,
  nameClassName,
  logoSrc,
  logoWidth,
  logoHeight,
}: MachinerySeriesBrandProps) {
  if (logoSrc && logoWidth && logoHeight) {
    return (
      <Image
        src={logoSrc}
        alt={name}
        width={logoWidth}
        height={logoHeight}
        className="h-5 w-auto"
      />
    );
  }

  return (
    <p
      className={cn(
        'text-xs leading-4 font-extrabold tracking-wide uppercase md:text-sm md:leading-5 md:font-bold',
        nameClassName,
      )}
    >
      {name}
    </p>
  );
}
