import { Clock, Phone, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { ContactsHeroHighlightItem } from '../config/content';
import { ContactsHeroHighlight } from './ContactsHeroHighlight';

const highlightIcons = {
  hours: Clock,
  weekend: Sun,
  phone: Phone,
} as const satisfies Record<ContactsHeroHighlightItem['id'], LucideIcon>;

type ContactsHeroHighlightsProps = {
  items: readonly ContactsHeroHighlightItem[];
};

export function ContactsHeroHighlights({ items }: ContactsHeroHighlightsProps) {
  return (
    <ul className="flex flex-wrap items-center justify-start gap-2 pt-4 md:gap-3 md:pt-6">
      {items.map((item) => {
        const Icon = highlightIcons[item.id];

        return (
          <ContactsHeroHighlight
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
