import type { NotFoundHintItem } from '../config/content';
import { notFoundHintIcons } from './notFoundHintIcons';

type NotFoundHintProps = {
  item: NotFoundHintItem;
};

export function NotFoundHint({ item }: NotFoundHintProps) {
  const Icon = notFoundHintIcons[item.id];
  const body = (
    <>
      <span className="bg-appButtonLight text-appCatalogAssuranceIcon rounded-highlight flex size-12 shrink-0 items-center justify-center">
        <Icon
          aria-hidden="true"
          className="size-5"
        />
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-appTertiary text-base leading-6 font-bold">
          {item.title}
        </span>
        <span className="text-appFooterTabletText text-sm leading-5">
          {item.description}
        </span>
      </span>
    </>
  );

  if (item.href) {
    return (
      <li className="h-full">
        <a
          href={item.href}
          className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft hover:border-appSecondary rounded-highlight flex h-full items-start gap-4 border p-4 transition-colors md:p-5"
        >
          {body}
        </a>
      </li>
    );
  }

  return (
    <li className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full items-start gap-4 border p-4 md:p-5">
      {body}
    </li>
  );
}
