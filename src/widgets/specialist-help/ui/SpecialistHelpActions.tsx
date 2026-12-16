'use client';

import { MessageSquare, Phone } from 'lucide-react';

import { useCallback, useState } from 'react';

import { Button } from '@/shared/ui/button';

import { specialistHelpContent } from '../config/content';
import { SpecialistHelpDialog } from './SpecialistHelpDialog';

export function SpecialistHelpActions() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <div className="flex w-full shrink-0 flex-col gap-3 md:w-auto md:flex-row">
        <Button
          href={specialistHelpContent.callHref}
          className="h-11 w-full rounded-full px-6 md:w-auto lg:h-12"
        >
          <Phone
            aria-hidden="true"
            className="size-4"
          />
          {specialistHelpContent.callLabel}
        </Button>
        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="border-appSecondary text-appSecondary hover:bg-appLightBackground h-11 w-full rounded-full border bg-transparent px-6 shadow-none md:w-auto lg:h-12"
        >
          <MessageSquare
            aria-hidden="true"
            className="size-4"
          />
          {specialistHelpContent.writeLabel}
        </Button>
      </div>
      <SpecialistHelpDialog
        open={open}
        onClose={close}
      />
    </>
  );
}
