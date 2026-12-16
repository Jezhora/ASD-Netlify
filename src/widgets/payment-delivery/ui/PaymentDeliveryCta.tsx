import { Mail, Phone } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { Button } from '@/shared/ui/button';

import { paymentDeliveryCta } from '../config/content';

const actionClassName =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sidebar px-5 text-sm leading-5 font-semibold transition-colors sm:w-auto lg:rounded-full';

export function PaymentDeliveryCta() {
  return (
    <section
      id={paymentDeliveryCta.id}
      aria-labelledby="contact-title"
      className="bg-appTertiary rounded-highlight lg:rounded-image flex scroll-mt-6 flex-col gap-6 px-5 py-8 md:px-8 md:py-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:px-10"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="text-textLight text-sm leading-5 font-semibold">
          {paymentDeliveryCta.eyebrow}
        </p>
        <h2
          id="contact-title"
          className="text-appPrimary text-2xl leading-8 font-bold tracking-[-0.6px] md:text-4xl md:leading-10"
        >
          {paymentDeliveryCta.title}
        </h2>
        <p className="text-appFooterMobileText text-sm leading-5 md:text-base md:leading-6">
          {paymentDeliveryCta.description}
        </p>
        <p className="text-appPrimary text-sm leading-5 font-semibold md:text-base">
          {paymentDeliveryCta.closing}
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 lg:w-auto lg:items-stretch">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
          <a
            href={paymentDeliveryCta.phone.href}
            className={cn(
              actionClassName,
              'bg-appPrimary text-appSecondary hover:bg-appButtonLight',
            )}
          >
            <Phone
              aria-hidden="true"
              className="size-4 shrink-0"
            />
            {paymentDeliveryCta.phone.label}
          </a>
          <a
            href={paymentDeliveryCta.email.href}
            className={cn(
              actionClassName,
              'border-appPrimary text-appPrimary hover:bg-appBorderMobile border',
            )}
          >
            <Mail
              aria-hidden="true"
              className="size-4 shrink-0"
            />
            {paymentDeliveryCta.email.label}
          </a>
          <Button
            href={paymentDeliveryCta.contacts.href}
            className={cn(
              actionClassName,
              'border-appPrimary text-appPrimary hover:bg-appPrimary hover:text-appSecondary border bg-transparent shadow-none',
            )}
          >
            {paymentDeliveryCta.contacts.label}
          </Button>
        </div>
        <p className="text-appFooterMobileText text-xs leading-4">
          {paymentDeliveryCta.hours}
        </p>
      </div>
    </section>
  );
}
