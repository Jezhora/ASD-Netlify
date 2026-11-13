'use client';

import { ArrowDown } from 'lucide-react';

export function HeroScrollButton() {
  return (
    <button
      type="button"
      aria-label="Прокрутить вниз"
      className="border-appPrimary bg-appSecondary text-appPrimary hover:bg-appTertiary inline-flex size-14 cursor-pointer items-center justify-center rounded-full border-4 transition-colors"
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
  );
}
