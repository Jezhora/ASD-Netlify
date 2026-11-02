import { Mail, MapPin, Phone } from 'lucide-react';

import { footerContacts } from '../config/content';
import { FooterContactRow } from './FooterContactRow';

const contactRows = [
  { icon: MapPin, label: footerContacts.address },
  {
    icon: Phone,
    label: footerContacts.phoneLabel,
    href: footerContacts.phoneHref,
    accent: true,
  },
  { icon: Mail, label: footerContacts.emailLabel, href: footerContacts.emailHref },
] as const;

export function FooterContacts() {
  return (
    <div className="flex flex-col gap-5">
      <ul className="flex flex-col gap-3">
        {contactRows.map((row) => (
          <FooterContactRow
            key={row.label}
            {...row}
          />
        ))}
      </ul>
      <p className="text-footerTextSecondary text-xs leading-4">
        {footerContacts.hours}
      </p>
    </div>
  );
}
