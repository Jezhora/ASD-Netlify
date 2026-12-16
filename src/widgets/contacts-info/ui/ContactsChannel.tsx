import type { ContactsChannelItem } from '../config/content';
import { contactsChannelIcons } from './contactsChannelIcons';

type ContactsChannelProps = {
  item: ContactsChannelItem;
};

export function ContactsChannel({ item }: ContactsChannelProps) {
  const Icon = contactsChannelIcons[item.id];
  const content = (
    <>
      <span className="bg-appButtonLight text-appCatalogAssuranceIcon rounded-highlight flex size-12 shrink-0 items-center justify-center">
        <Icon
          aria-hidden="true"
          className="size-5"
        />
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-appFooterTabletText text-xs leading-4 font-semibold">
          {item.title}
        </span>
        <span className="text-appTertiary text-base leading-6 font-bold break-words md:text-lg">
          {item.value}
        </span>
        <span className="text-appFooterTabletText text-xs leading-4">
          {item.note}
        </span>
      </span>
    </>
  );

  if (item.href) {
    return (
      <li>
        <a
          href={item.href}
          className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft hover:border-appSecondary rounded-highlight flex h-full items-start gap-4 border p-4 transition-colors md:p-5"
        >
          {content}
        </a>
      </li>
    );
  }

  return (
    <li className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full items-start gap-4 border p-4 md:p-5">
      {content}
    </li>
  );
}
