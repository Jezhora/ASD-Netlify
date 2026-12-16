'use client';

import { Send } from 'lucide-react';

import { type FormEvent, useId } from 'react';

import { Button } from '@/shared/ui/button';

import { contactsForm } from '../config/content';

const fieldClassName =
  'border-appBorderTertiary bg-appLightBackground text-textPrimary placeholder:text-appSearchPlaceholder focus:border-appSecondary w-full rounded-sidebar border px-4 py-3 text-base leading-6 outline-none transition-colors';

export function ContactsForm() {
  const emailId = useId();
  const phoneId = useId();
  const messageId = useId();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex h-full flex-col gap-5 border p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <p className="text-appSecondary text-sm leading-5 font-semibold">
          {contactsForm.eyebrow}
        </p>
        <h3 className="text-textPrimary text-2xl leading-8 font-bold">
          {contactsForm.title}
        </h3>
        <p className="text-textFooter text-sm leading-5">
          {contactsForm.description}
        </p>
      </div>
      <form
        className="flex flex-1 flex-col gap-4"
        onSubmit={onSubmit}
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor={emailId}
            className="text-appTertiary text-sm leading-5 font-semibold"
          >
            {contactsForm.emailLabel}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={contactsForm.emailPlaceholder}
            className={fieldClassName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor={phoneId}
            className="text-appTertiary text-sm leading-5 font-semibold"
          >
            {contactsForm.phoneLabel}
          </label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder={contactsForm.phonePlaceholder}
            className={fieldClassName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor={messageId}
            className="text-appTertiary text-sm leading-5 font-semibold"
          >
            {contactsForm.messageLabel}
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={5}
            placeholder={contactsForm.messagePlaceholder}
            className={`${fieldClassName} min-h-32 resize-y`}
          />
        </div>
        <div className="mt-auto flex flex-col gap-3 pt-2">
          <Button
            type="submit"
            className="w-full rounded-full px-6 py-3.5"
          >
            {contactsForm.submit}
            <Send
              aria-hidden="true"
              className="size-4"
            />
          </Button>
        </div>
      </form>
    </section>
  );
}
