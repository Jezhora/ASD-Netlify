import { contactsHero } from '../config/content';
import { ContactsHeroBreadcrumb } from './ContactsHeroBreadcrumb';
import { ContactsHeroHeading } from './ContactsHeroHeading';
import { ContactsHeroHighlights } from './ContactsHeroHighlights';

export function ContactsHeroContent() {
  return (
    <div className="relative z-10 flex w-full flex-col items-start gap-3 lg:gap-6">
      <ContactsHeroBreadcrumb items={contactsHero.breadcrumbs} />
      <div className="flex w-full max-w-3xl flex-col items-start">
        <ContactsHeroHeading
          eyebrow={contactsHero.eyebrow}
          title={contactsHero.title}
        />
        <p className="text-appProductCardDescriptionText pt-2 text-base leading-6 md:pt-4 md:text-xl md:leading-7 lg:pt-6 lg:text-lg">
          {contactsHero.subtitle}
        </p>
        <ContactsHeroHighlights items={contactsHero.highlights} />
      </div>
    </div>
  );
}
