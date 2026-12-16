import { PAGES } from '@/shared/config/pages-url.config';

export type NotFoundHintId = 'address' | 'catalog' | 'contacts';

export type NotFoundHintItem = {
  id: NotFoundHintId;
  title: string;
  description: string;
  href?: string;
};

export const notFoundContent = {
  imageSrc: '/backgrounds/heroHomeNight.jpg',
  badge: 'Позиция не найдена',
  code: '404',
  title: 'Эта делянка пустует',
  description:
    'Поле под этим адресом не засеяно. Такой страницы нет среди запчастей Claas и John Deere — проверьте ссылку или вернитесь к подбору OEM.',
  homeLabel: 'На главную',
  homeHref: PAGES.HOME,
  catalogLabel: 'Каталог запчастей',
  catalogHref: PAGES.CLAAS,
  hints: [
    {
      id: 'address',
      title: 'Проверьте адрес',
      description:
        'В ссылке могла закрасться опечатка в номере или названии страницы.',
    },
    {
      id: 'catalog',
      title: 'Откройте каталог',
      description:
        'На складе лежат запчасти для комбайнов и тракторов Claas и John Deere.',
      href: PAGES.CLAAS,
    },
    {
      id: 'contacts',
      title: 'Напишите на склад',
      description:
        'Если деталь нужна в хозяйство, директор Кайдалов Ю.Ю. ответит в рабочие часы.',
      href: PAGES.CONTACTS,
    },
  ],
} as const satisfies {
  imageSrc: string;
  badge: string;
  code: string;
  title: string;
  description: string;
  homeLabel: string;
  homeHref: string;
  catalogLabel: string;
  catalogHref: string;
  hints: readonly NotFoundHintItem[];
};
