import Image from 'next/image';

import { contactsHero } from './config/content';
import { ContactsHeroContent } from './ui';

export function ContactsHero() {
  return (
    <section className="relative flex w-full items-center overflow-hidden px-4 pt-10 pb-10 md:px-20 md:pt-14 md:pb-12 lg:px-16 lg:pt-8 lg:pb-14">
      <Image
        src={contactsHero.imageSrc}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 1280px) 1280px, 100vw"
        className="object-cover object-[center_42%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:var(--app-catalogHeroGradient)]"
      />
      <ContactsHeroContent />
    </section>
  );
}
