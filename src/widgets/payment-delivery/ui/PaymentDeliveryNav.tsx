import { paymentDeliveryIntro, paymentDeliveryNav } from '../config/content';

export function PaymentDeliveryNav() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-appCatalogTextSecondary max-w-3xl text-sm leading-5 md:text-base md:leading-6">
        {paymentDeliveryIntro}
      </p>
      <nav aria-label="Разделы страницы">
        <ul className="flex flex-wrap gap-2">
          {paymentDeliveryNav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="border-appBorderTabletSecondary bg-appPrimary text-appTertiary hover:border-appSecondary inline-flex min-h-11 items-center rounded-full border px-4 text-sm leading-5 font-semibold transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
