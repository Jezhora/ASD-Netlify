import { PAGES } from '@/shared/config/pages-url.config';

export const cabinetContent = {
  imageSrc: '/backgrounds/heroHomeNight.jpg',
  title: 'Оформи заказ всего в пару кликов из личного кабинета',
  description:
    'Управляйте поставками сельхозтехники онлайн: быстрый повтор заказов по OEM, персональные оптовые цены, резервирование на складе и отслеживание доставки в реальном времени.',
  descriptionTablet:
    'Автоматическое выставление счетов с НДС, отслеживание трек-номеров, история покупок и закрепленный персональный агроинженер.',
  descriptionMobile:
    'Автоматический расчет скидок, персональные лимиты отсрочки платежа и доступ к актуальным складским остаткам 24/7.',
  eyebrow: 'B2B Портал для хозяйств',
  loginLabel: 'Войти в личный кабинет',
  loginHref: PAGES.ACCOUNT,
  registerLabel: 'Регистрация компании',
  registerHref: PAGES.AUTH,
} as const;

export const cabinetFeatures = [
  {
    id: 'order',
    title: 'Быстрое оформление',
    description: 'Пару кликов чтобы найти и купить',
  },
  {
    id: 'manager',
    title: 'Персональный менеджер',
    description: 'Всегда поможем найти',
  },
  {
    id: 'documents',
    title: 'ЭДО и документы',
    description: 'Быстро готовим документы',
  },
] as const;

export const cabinetMobileFeatures = [
  {
    id: 'order',
    title: 'Быстрое оформление и повтор регулярных заказов',
  },
  {
    id: 'manager',
    title: 'Персональный агроинженер-менеджер',
  },
  {
    id: 'documents',
    title: 'Мгновенный ЭДО, УПД и акты сверок онлайн',
  },
] as const;
