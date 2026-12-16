'use client';

import { X } from 'lucide-react';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import { specialistHelpForm } from '../config/content';

const fieldClassName =
  'border-appBorderTertiary bg-appLightBackground text-textPrimary placeholder:text-appSearchPlaceholder focus:border-appSecondary w-full rounded-sidebar border px-4 py-3 text-base leading-6 outline-none transition-colors';

const closeDurationMs = 300;

type SpecialistHelpDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function SpecialistHelpDialog({ open, onClose }: SpecialistHelpDialogProps) {
  const titleId = useId();
  const phoneId = useId();
  const nameId = useId();
  const messageId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(open);
  const [active, setActive] = useState(false);

  if (open && !rendered) {
    setRendered(true);
  }

  if (!open && active) {
    setActive(false);
  }

  useEffect(() => {
    if (!open || !rendered) {
      return;
    }

    const frame = requestAnimationFrame(() => setActive(true));

    return () => cancelAnimationFrame(frame);
  }, [open, rendered]);

  useEffect(() => {
    if (open || !rendered) {
      return;
    }

    const timeout = window.setTimeout(() => setRendered(false), closeDurationMs);

    return () => window.clearTimeout(timeout);
  }, [open, rendered]);

  useEffect(() => {
    if (!open || !rendered) {
      return;
    }

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel?.querySelector<HTMLElement>('input')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panel) {
        return;
      }

      const focusable = [
        ...panel.querySelectorAll<HTMLElement>('button, input, textarea'),
      ].filter((element) => !element.hasAttribute('disabled'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, rendered, onClose]);

  if (!rendered) {
    return null;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div
        aria-hidden="true"
        className={cn(
          'bg-appTertiary/70 absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none',
          active ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'border-appBorderTabletSecondary bg-appPrimary shadow-shadowHard rounded-modal relative z-10 flex w-full max-w-lg flex-col gap-5 border p-5 transition duration-300 ease-out motion-reduce:transition-none md:p-6',
          active ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id={titleId}
              className="text-textPrimary text-2xl leading-8 font-bold"
            >
              {specialistHelpForm.title}
            </h2>
            <p className="text-textFooter text-sm leading-5">
              {specialistHelpForm.description}
            </p>
          </div>
          <button
            type="button"
            aria-label={specialistHelpForm.closeLabel}
            className="text-textFooter hover:text-textPrimary cursor-pointer"
            onClick={onClose}
          >
            <X
              aria-hidden="true"
              className="size-5"
            />
          </button>
        </div>
        <form
          className="flex flex-col gap-4"
          onSubmit={onSubmit}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor={phoneId}
              className="text-appTertiary text-sm leading-5 font-semibold"
            >
              {specialistHelpForm.phoneLabel}
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder={specialistHelpForm.phonePlaceholder}
              className={fieldClassName}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor={nameId}
              className="text-appTertiary text-sm leading-5 font-semibold"
            >
              {specialistHelpForm.nameLabel}
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={specialistHelpForm.namePlaceholder}
              className={fieldClassName}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor={messageId}
              className="text-appTertiary text-sm leading-5 font-semibold"
            >
              {specialistHelpForm.messageLabel}
            </label>
            <textarea
              id={messageId}
              name="message"
              required
              rows={4}
              placeholder={specialistHelpForm.messagePlaceholder}
              className={`${fieldClassName} min-h-28 resize-y`}
            />
          </div>
          <Button
            type="submit"
            className="w-full rounded-full px-6 py-3.5"
          >
            {specialistHelpForm.submit}
          </Button>
        </form>
      </div>
    </div>,
    document.body,
  );
}
