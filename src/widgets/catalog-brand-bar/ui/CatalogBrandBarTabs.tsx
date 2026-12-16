'use client';

import { useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

import { catalogBrandBarItems } from '../config/content';
import { CatalogBrandBarTab } from './CatalogBrandBarTab';

type Pill = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type CatalogBrandBarTabsProps = {
  activeId: string;
};

export function CatalogBrandBarTabs({ activeId }: CatalogBrandBarTabsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<Pill | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const measure = () => {
      const active = list.querySelector<HTMLElement>('[aria-current="page"]');

      if (!active) {
        return;
      }

      setPill({
        left: active.offsetLeft,
        top: active.offsetTop,
        width: active.offsetWidth,
        height: active.offsetHeight,
      });
    };

    measure();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(measure);
    observer.observe(list);

    for (const link of list.querySelectorAll('a')) {
      observer.observe(link);
    }

    return () => observer.disconnect();
  }, [activeId]);

  return (
    <div
      ref={listRef}
      className="bg-appButtonLight relative flex min-w-0 flex-wrap items-center gap-1 rounded-full p-1 md:gap-2"
    >
      <span
        aria-hidden="true"
        className={cn(
          'bg-appTertiary pointer-events-none absolute rounded-full [box-shadow:var(--shadow-soft),var(--shadow-hard)]',
          'transition-[left,top,width,height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          pill ? 'opacity-100' : 'opacity-0',
        )}
        style={
          pill
            ? {
                left: pill.left,
                top: pill.top,
                width: pill.width,
                height: pill.height,
              }
            : undefined
        }
      />
      {catalogBrandBarItems.map((item) => (
        <CatalogBrandBarTab
          key={item.id}
          href={item.href}
          label={item.label}
          logoSrc={item.logoSrc}
          logoWidth={item.logoWidth}
          logoHeight={item.logoHeight}
          isActive={item.id === activeId}
        />
      ))}
    </div>
  );
}
