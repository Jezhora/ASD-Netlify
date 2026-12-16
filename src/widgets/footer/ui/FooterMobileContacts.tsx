import { Clock, Mail, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { footerMobileContacts } from '../config/content';
import { FooterContactRow } from './FooterContactRow';

const contactIcons = {
  phone: Phone,
  email: Mail,
  hours: Clock,
} as const satisfies Record<(typeof footerMobileContacts)[number]['id'], LucideIcon>;

export function FooterMobileContacts() {
  return (
    <ul className="border-appBorderMobile bg-appPrimary/5 rounded-footerMobile flex flex-col gap-2.5 border p-3.5">
      {footerMobileContacts.map((contact) => (
        <FooterContactRow
          key={contact.id}
          icon={contactIcons[contact.id]}
          label={contact.label}
          href={'href' in contact ? contact.href : undefined}
          accent={'accent' in contact ? contact.accent : false}
        />
      ))}
    </ul>
  );
}
