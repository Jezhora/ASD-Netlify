import { ArrowRight, House } from 'lucide-react';

import { Button } from '@/shared/ui/button';

import { notFoundContent } from '../config/content';

export function NotFoundActions() {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
      <Button
        href={notFoundContent.homeHref}
        className="w-full rounded-full px-6 py-3.5 sm:w-auto"
      >
        <House
          aria-hidden="true"
          className="size-4"
        />
        {notFoundContent.homeLabel}
      </Button>
      <Button
        href={notFoundContent.catalogHref}
        className="border-appPrimary text-appPrimary hover:bg-appPrimary hover:text-appSecondary w-full rounded-full border bg-transparent px-6 py-3.5 shadow-none sm:w-auto"
      >
        {notFoundContent.catalogLabel}
        <ArrowRight
          aria-hidden="true"
          className="size-4"
        />
      </Button>
    </div>
  );
}
