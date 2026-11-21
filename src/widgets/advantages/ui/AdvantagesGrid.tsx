import { advantages } from '../config/content';
import {
  advantageMarkBackground,
  advantageMarkBorder,
  advantageNoteColor,
  advantageNoteIconColor,
} from '../model/advantageCardSurface';
import { advantageBadgeIcons } from './advantageBadgeIcons';
import { advantageNoteIcons } from './advantageNoteIcons';
import { AdvantageCard } from './index';

export function AdvantagesGrid() {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-6">
      {advantages.map((item) => {
        const Icon = advantageNoteIcons[item.id];
        const BadgeIcon = advantageBadgeIcons[item.id];

        return (
          <li
            key={item.id}
            className="flex"
          >
            <AdvantageCard
              title={item.title}
              description={item.description}
              {...('descriptionTablet' in item
                ? {
                    descriptionTablet: item.descriptionTablet,
                    descriptionMobile: item.descriptionMobile,
                  }
                : {})}
              note={item.note}
              noteCompact={item.noteCompact}
              tone={item.tone}
              markClassName={`${advantageMarkBackground[item.id]} ${advantageMarkBorder[item.id]}`}
              noteClassName={advantageNoteColor[item.id]}
              icon={
                <Icon
                  aria-hidden="true"
                  className={`${advantageNoteIconColor[item.id]} size-4 shrink-0`}
                />
              }
              badge={
                <BadgeIcon
                  aria-hidden="true"
                  className="text-textLight size-5 md:size-6"
                />
              }
            />
          </li>
        );
      })}
    </ul>
  );
}
