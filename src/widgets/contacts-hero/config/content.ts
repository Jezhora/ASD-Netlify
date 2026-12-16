import { PAGES } from '@/shared/config/pages-url.config';

export type ContactsHeroCrumb = {
  id: string;
  label: string;
  href?: string;
};

export type ContactsHeroHighlightId = 'hours' | 'weekend' | 'phone';

export type ContactsHeroHighlightItem = {
  id: ContactsHeroHighlightId;
  label: string;
};

export const contactsHero = {
  imageSrc: '/backgrounds/contactsHeroBg.jpg',
  eyebrow: 'АСД Агроспецдеталь',
  title: 'Контакты',
  subtitle:
    'Подберём деталь для комбайна или трактора, проверим наличие и подготовим счёт.',
  breadcrumbs: [
    { id: 'home', label: 'Главная', href: PAGES.HOME },
    { id: 'contacts', label: 'Контакты' },
  ],
  highlights: [
    { id: 'hours', label: 'Пн–Пт, 08:00–20:00' },
    { id: 'weekend', label: 'Суббота и воскресенье — выходной' },
    { id: 'phone', label: '+7 (929) 003-48-47' },
  ],
} as const satisfies {
  imageSrc: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: readonly ContactsHeroCrumb[];
  highlights: readonly ContactsHeroHighlightItem[];
};
