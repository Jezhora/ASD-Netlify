import { PAGES } from '@/shared/config/pages-url.config';

export type PaymentDeliveryHeroCrumb = {
  id: string;
  label: string;
  href?: string;
};

export type PaymentDeliveryHeroHighlightId =
  'audience' | 'vat' | 'terminal' | 'warehouse';

export type PaymentDeliveryHeroHighlightItem = {
  id: PaymentDeliveryHeroHighlightId;
  label: string;
};

export const paymentDeliveryHero = {
  imageSrc: '/backgrounds/paymentDeliveryHeroLogo.jpg',
  eyebrow: 'АСД Агроспецдеталь',
  title: 'Оплата и доставка',
  subtitle:
    'Поставляем запчасти для сельхоз- и спецтехники частным покупателям и предприятиям по всей России. Форму оплаты и способ доставки подстраиваем под сроки и бюджет заказа.',
  breadcrumbs: [
    { id: 'home', label: 'Главная', href: PAGES.HOME },
    { id: 'delivery', label: 'Оплата и доставка' },
  ],
  highlights: [
    { id: 'audience', label: 'Частным покупателям и компаниям' },
    { id: 'vat', label: 'Безнал с НДС 22%' },
    { id: 'terminal', label: 'Бесплатно до терминала и ПВЗ' },
    { id: 'warehouse', label: 'Склад в Белгороде' },
  ],
} as const satisfies {
  imageSrc: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: readonly PaymentDeliveryHeroCrumb[];
  highlights: readonly PaymentDeliveryHeroHighlightItem[];
};
