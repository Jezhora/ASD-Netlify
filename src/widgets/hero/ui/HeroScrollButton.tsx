'use client';

import { ArrowDown } from 'lucide-react';

import { useEffect, useState } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

export function HeroScrollButton() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hideAfter = 48;

    const update = () => {
      setVisible(window.scrollY <= hideAfter);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });

    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-8 z-20 flex justify-center transition-opacity duration-300',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <button
        type="button"
        aria-label="Прокрутить вниз"
        className="border-appPrimary bg-appSecondary text-appPrimary hover:bg-appTertiary animate-hero-scroll-bounce inline-flex size-14 cursor-pointer items-center justify-center rounded-full border-4 transition-colors motion-reduce:animate-none"
        onClick={(event) => {
          const section = event.currentTarget.closest('section');
          let next = section?.nextElementSibling;

          while (
            next instanceof HTMLElement &&
            getComputedStyle(next).display === 'none'
          ) {
            next = next.nextElementSibling;
          }

          if (next instanceof HTMLElement) {
            next.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
      >
        <ArrowDown
          aria-hidden="true"
          className="size-5"
        />
      </button>
    </div>
  );
}
