import { CircleCheck, NotepadText, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { heroHighlights } from '../config/content';
import { HeroHighlight } from './HeroHighlight';

const highlightIcons = {
  stock: CircleCheck,
  delivery: Truck,
  help: NotepadText,
} as const satisfies Record<(typeof heroHighlights)[number]['id'], LucideIcon>;

export function HeroHighlights() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3">
      {heroHighlights.map((item) => {
        const Icon = highlightIcons[item.id];

        return (
          <HeroHighlight
            key={item.id}
            label={item.label}
            icon={
              <Icon
                aria-hidden="true"
                className="text-textLight size-3.5 shrink-0"
              />
            }
          />
        );
      })}
    </ul>
  );
}
