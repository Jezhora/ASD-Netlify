import { PAGES } from '@/shared/config/pages-url.config';

export type HeaderLink = {
  href: string;
  label: string;
};

export const headerNavigation = [
  { href: PAGES.CLAAS, label: 'Каталог запчастей' },
  { href: PAGES.DELIVERY, label: 'Оплата и доставка' },
  { href: PAGES.CONTACTS, label: 'Контакты' },
] as const satisfies readonly HeaderLink[];

export const headerAccountLink = {
  href: PAGES.ACCOUNT,
  label: 'Онлайн заказ / Кабинет',
} as const satisfies HeaderLink;

export const headerCartLink = {
  href: PAGES.CART,
  label: 'Корзина',
} as const satisfies HeaderLink;

export function isHeaderLinkActive(pathname: string, href: string) {
  if (href === PAGES.CLAAS) {
    return pathname === href || pathname.startsWith(`${PAGES.CATALOG}/`);
  }

  return pathname === href;
}
