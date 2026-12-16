import Link from 'next/link';

import type { PaymentDeliveryHeroCrumb } from '../config/content';

type PaymentDeliveryHeroBreadcrumbProps = {
  items: readonly PaymentDeliveryHeroCrumb[];
};

export function PaymentDeliveryHeroBreadcrumb({
  items,
}: PaymentDeliveryHeroBreadcrumbProps) {
  return (
    <nav aria-label="Хлебные крошки">
      <ol className="bg-appBorderMobile inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full px-3 py-1 text-xs leading-4">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="inline-flex items-center gap-2"
          >
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="text-appProductCardDescriptionText"
              >
                /
              </span>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="text-appProductCardDescriptionText hover:text-appPrimary transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="text-textLight font-medium"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
