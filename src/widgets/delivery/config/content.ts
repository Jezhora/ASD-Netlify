import { PAGES } from '@/shared/config/pages-url.config';

export const deliveryContent = {
  title: 'Бесплатная доставка по всей России',
  description:
    'Оперативно доставляем оригинальные запчасти и проверенные аналоги Claas и John Deere прямо в ваше хозяйство или до терминала ТК без задержек в посевной и уборочный сезоны.',
  imageSrc: '/backgrounds/paymentDeliveryHeroLogo.jpg',
  catalogLabel: 'Перейти в каталог запчастей',
  catalogHref: PAGES.CLAAS,
} as const;

export const deliveryHighlights = [
  {
    id: 'fleet',
    label: 'Собственный автопарк и экспресс-отправка',
    tabletTitle: 'Собственный автопарк',
    tabletDescription: 'Экспресс-отправка и сопровождение персональным экспедитором',
  },
  {
    id: 'time',
    label: 'От 24 часов прямо в хозяйство',
    tabletTitle: 'От 24 часов',
    tabletDescription: 'Прямо в хозяйство или на базу заказчика в регионе',
  },
] as const;

export const deliveryTabletContent = {
  eyebrow: 'Логистическая сеть АСД',
  titleLines: ['Бесплатная доставка', 'по всей России'],
  description:
    'Оперативная экспресс-доставка без задержек в посевной и уборочный сезоны. Мы понимаем цену каждого часа простоя техники в поле, поэтому обеспечиваем отгрузку в день заявки.',
  imageSrc: deliveryContent.imageSrc,
  catalogLabel: deliveryContent.catalogLabel,
  catalogHref: deliveryContent.catalogHref,
} as const;

export const deliveryMobileBadges = [
  {
    id: 'fleet',
    label: deliveryHighlights[0].tabletTitle,
    tone: 'solid',
  },
  {
    id: 'time',
    label: 'От 24 часов в хозяйство',
    tone: 'outline',
  },
] as const;

export const deliveryMobileStats = [
  {
    id: 'price',
    value: '0 ₽',
    caption: 'При заказе от 50 тыс. ₽',
  },
  {
    id: 'schedule',
    value: '24/7',
    caption: 'Отгрузки в сезон уборки',
  },
] as const;

export const deliveryMobileContent = {
  titleLines: ['Бесплатная доставка по', 'всей России'],
  description:
    'Оперативная экспресс-логистика оригинальных деталей Claas и John Deere. Отправляем в день подтверждения заявки из ближайшего регионального распределительного центра.',
  imageSrc: deliveryContent.imageSrc,
} as const;
