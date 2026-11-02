import { mobileSalesPhone } from '@/shared/config/contacts';
import { PAGES } from '@/shared/config/pages-url.config';

export const quickActions = [
  {
    id: 'call',
    href: mobileSalesPhone.href,
    label: 'Позвонить',
    className: 'bg-appButtonLight text-footerBg hover:bg-appBorderColor',
  },
  {
    id: 'pick',
    href: PAGES.CATALOG,
    label: 'Подобрать',
    className: '',
  },
] as const;
