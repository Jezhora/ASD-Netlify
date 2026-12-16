import type { Metadata } from 'next';

import { PaymentDeliveryHero } from '@/widgets/payment-delivery-hero/PaymentDeliveryHero';
import { PaymentDelivery } from '@/widgets/payment-delivery/PaymentDelivery';

export const metadata: Metadata = {
  title: 'Оплата и доставка — АСД Агроспецдеталь',
  description:
    'Оплата с НДС 22% и наличный расчёт, документы для юрлиц, бесплатная доставка до терминала и ПВЗ, самовывоз со склада в Белгороде.',
};

export default function DeliveryPage() {
  return (
    <main className="bg-appCatalogBackground flex flex-1 flex-col">
      <PaymentDeliveryHero />
      <PaymentDelivery />
    </main>
  );
}
