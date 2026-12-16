import { mobileSalesPhone } from '@/shared/config/contacts';
import { PAGES } from '@/shared/config/pages-url.config';

export type FooterLinkItem = {
  href: string;
  label: string;
};

export const footerBrand = {
  description:
    'Надежный поставщик оригинальных и аналоговых запчастей для Claas и John Deere.',
} as const;

export const footerColumns = [
  {
    title: 'Каталог и сервис',
    links: [
      { href: PAGES.CLAAS, label: 'Запчасти Claas' },
      { href: PAGES.JOHN_DEERE, label: 'Запчасти John Deere' },
    ],
  },
  {
    title: 'Информация',
    links: [
      { href: PAGES.ABOUT, label: 'О компании' },
      { href: PAGES.DELIVERY, label: 'Условия доставки и оплаты' },
      { href: PAGES.WHOLESALE, label: 'Оптовым покупателям и агрохолдингам' },
      { href: PAGES.PRIVACY, label: 'Политика конфиденциальности' },
    ],
  },
] as const satisfies readonly {
  title: string;
  links: readonly FooterLinkItem[];
}[];

export const footerContactsTitle = 'Контакты отдела продаж';

export const footerContacts = {
  address: 'г. Москва, ул. Промышленная, д. 15',
  phoneLabel: '+7 (800) 555-01-99',
  phoneHref: 'tel:+78005550199',
  emailLabel: 'info@asdagro.ru',
  emailHref: 'mailto:info@asdagro.ru',
  hours: 'Режим работы: Пн–Сб: 08:00 – 20:00 (МСК)',
} as const;

export const footerCopyright =
  '© 2024 АСД Агроспецдеталь. Все права защищены. Поставки запчастей по России.';

export const footerTabletBrand = {
  description:
    'АСД (Агроспецдеталь) — оптово-розничные поставки оригинальных и аналоговых запчастей для высокопроизводительной агротехники.',
  note: { href: PAGES.OEM, label: 'OEM Quality Spare Parts' },
} as const satisfies { description: string; note: FooterLinkItem };

export const footerTabletColumns = [
  {
    title: 'Каталог',
    links: [
      { href: PAGES.CLAAS, label: 'Запчасти Claas' },
      { href: PAGES.JOHN_DEERE, label: 'Запчасти John Deere' },
      { href: PAGES.ENGINES, label: 'Двигатели и гидравлика' },
      { href: PAGES.CONSUMABLES, label: 'Расходные материалы' },
      { href: PAGES.ATTACHMENTS, label: 'Жатки и навеска' },
    ],
  },
  {
    title: 'Информация',
    links: [
      { href: PAGES.ABOUT, label: 'О компании' },
      { href: PAGES.DELIVERY, label: 'Условия доставки' },
      { href: PAGES.WARRANTY, label: 'Гарантия и возврат' },
      { href: PAGES.WHOLESALE, label: 'Оптовым клиентам' },
      { href: PAGES.DOCUMENTS, label: 'ЭДО и сертификаты' },
    ],
  },
] as const satisfies readonly {
  title: string;
  links: readonly FooterLinkItem[];
}[];

export const footerTabletContactsTitle = 'Связь с нами';

export const footerTabletContacts = [
  {
    caption: 'Бесплатная горячая линия:',
    href: 'tel:+78005550199',
    label: '+7 (800) 555-01-99',
  },
  {
    caption: 'Отдел снабжения:',
    href: 'mailto:order@asd-agro.ru',
    label: 'order@asd-agro.ru',
  },
] as const;

export const footerTabletStatus = 'Склад работает 24/7';

export const footerTabletCopyright =
  '© 2024 Агроспецдеталь (АСД). OEM Quality Spare Parts. Все права защищены.';

export const footerTabletLegal = [
  { href: PAGES.PRIVACY, label: 'Политика конфиденциальности' },
  { href: PAGES.TERMS, label: 'Пользовательское соглашение' },
] as const satisfies readonly FooterLinkItem[];

export const footerMobileBrand = {
  description:
    'АСД (Агроспецдеталь) — оптовые и розничные поставки оригинальных и аналоговых запчастей OEM качества для европейской и американской сельхозтехники.',
} as const;

export const footerMobileContacts = [
  {
    id: 'phone',
    label: mobileSalesPhone.label,
    href: mobileSalesPhone.href,
    accent: true,
  },
  { id: 'email', label: 'info@asdspec.ru', href: 'mailto:info@asdspec.ru' },
  { id: 'hours', label: 'Пн–Сб: 08:00 – 19:00 (МСК)' },
] as const;

export const footerMobileLinkRows = [
  [
    { href: PAGES.TERMS, label: 'Terms of Service' },
    { href: PAGES.PRIVACY, label: 'Privacy Policy' },
    { href: PAGES.SHIPPING, label: 'Shipping & Returns' },
  ],
  [
    { href: PAGES.WHOLESALE, label: 'Wholesale Portal' },
    { href: PAGES.CONTACTS, label: 'Contact Support' },
  ],
] as const satisfies readonly (readonly FooterLinkItem[])[];
