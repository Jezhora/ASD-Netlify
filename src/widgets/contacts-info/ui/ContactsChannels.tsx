import { contactsChannels } from '../config/content';
import { ContactsChannel } from './ContactsChannel';

export function ContactsChannels() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {contactsChannels.map((item) => (
        <ContactsChannel
          key={item.id}
          item={item}
        />
      ))}
    </ul>
  );
}
