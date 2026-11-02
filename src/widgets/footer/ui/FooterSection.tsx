import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

type FooterSectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function FooterSection({ title, children, className }: FooterSectionProps) {
  return (
    <section className={cn('flex flex-col gap-2.5 pb-25.5', className)}>
      <h2 className="text-appPrimary pb-2 text-xs leading-4 font-bold tracking-wide uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
