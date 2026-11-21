import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

import { advantageCardBackground } from '../model/advantageCardSurface';
import { AdvantageCardFooter, AdvantageMark } from './index';

type AdvantageCardProps = {
  title: string;
  description: string;
  descriptionTablet?: string;
  descriptionMobile?: string;
  note: string;
  noteCompact: string;
  tone: keyof typeof advantageCardBackground;
  markClassName: string;
  noteClassName: string;
  icon: ReactNode;
  badge: ReactNode;
};

export function AdvantageCard({
  title,
  description,
  descriptionTablet,
  descriptionMobile,
  note,
  noteCompact,
  tone,
  markClassName,
  noteClassName,
  icon,
  badge,
}: AdvantageCardProps) {
  return (
    <article
      className={cn(
        advantageCardBackground[tone],
        'rounded-highlight lg:rounded-modal relative flex h-full w-full gap-3.5 p-4 md:flex-col md:gap-2 md:p-6 lg:gap-0 lg:p-8',
      )}
    >
      <div className="rounded-sidebar md:rounded-btn bg-appBorderMobile flex h-10 w-10 items-center justify-center md:h-12 md:w-12 lg:hidden">
        {badge}
      </div>
      <div className="flex flex-1 flex-col gap-[1.13px] md:gap-2 lg:gap-3.5">
        <h3 className="text-appPrimary text-[17px] leading-[25.5px] font-bold md:pt-3 md:text-lg md:leading-7 md:tracking-[-0.6px] lg:mr-5.5 lg:pt-0 lg:pb-3 lg:text-2xl lg:leading-8.25">
          {title}
        </h3>
        <p className="text-appFooterMobileText md:text-appProductCardDescriptionText lg:text-appAdvantagesCardText mt-auto text-[13px] leading-[21.13px] md:text-xs md:leading-[19.5px] lg:pb-[0.88px] lg:text-sm lg:leading-[22.75px]">
          {descriptionTablet && descriptionMobile ? (
            <>
              <span className="md:hidden">{descriptionMobile}</span>
              <span className="hidden md:inline lg:hidden">{descriptionTablet}</span>
              <span className="hidden lg:inline">{description}</span>
            </>
          ) : (
            description
          )}
        </p>
      </div>
      <AdvantageCardFooter
        note={note}
        noteCompact={noteCompact}
        noteClassName={noteClassName}
        icon={icon}
      />
      <AdvantageMark className={cn('absolute top-4 right-4', markClassName)} />
    </article>
  );
}
