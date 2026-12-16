import { contactsRequisites } from '../config/content';
import { ContactsRequisite } from './ContactsRequisite';

export function ContactsRequisites() {
  return (
    <section className="border-appBorderTabletSecondary bg-appPrimary shadow-shadowSoft rounded-highlight flex flex-col gap-4 border p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <p className="text-appSecondary text-sm leading-5 font-semibold">
          {contactsRequisites.eyebrow}
        </p>
        <h3 className="text-textPrimary text-2xl leading-8 font-bold">
          {contactsRequisites.title}
        </h3>
        <p className="text-textFooter text-sm leading-5">
          {contactsRequisites.description}
        </p>
      </div>
      <dl className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {contactsRequisites.items.map((item) => (
          <ContactsRequisite
            key={item.id}
            item={item}
          />
        ))}
      </dl>
    </section>
  );
}
