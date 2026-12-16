import { footerTabletContacts, footerTabletStatus } from '../config/content';
import { FooterContactPair } from './FooterContactPair';

export function FooterTabletContacts() {
  return (
    <div className="flex flex-col gap-3">
      {footerTabletContacts.map((contact) => (
        <FooterContactPair
          key={contact.href}
          caption={contact.caption}
          href={contact.href}
          label={contact.label}
        />
      ))}
      <p className="text-appStatusText rounded-modal bg-appPrimary/5 flex w-fit items-center gap-1.5 px-2.5 py-1">
        <span
          aria-hidden="true"
          className="bg-appStatusText size-2 shrink-0 rounded-full"
        />
        {footerTabletStatus}
      </p>
    </div>
  );
}
