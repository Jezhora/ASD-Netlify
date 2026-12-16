import { cn } from '@/shared/lib/shadcn/utils';

import type { ContactsRequisiteItem } from '../config/content';

type ContactsRequisiteProps = {
  item: ContactsRequisiteItem;
};

export function ContactsRequisite({ item }: ContactsRequisiteProps) {
  return (
    <div
      className={cn(
        'bg-appLightBackground rounded-sidebar flex min-w-0 flex-col gap-1 px-4 py-3',
        item.wide && 'md:col-span-2',
      )}
    >
      <dt className="text-appFooterTabletText text-xs leading-4 font-semibold">
        {item.label}
      </dt>
      <dd
        className={cn(
          'text-appTertiary text-base leading-6 font-bold break-words',
          item.numeric && 'break-all tabular-nums',
        )}
      >
        {item.value}
      </dd>
    </div>
  );
}
