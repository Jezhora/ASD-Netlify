import { deliveryTerms, paymentTerms } from './config/content';
import {
  OrderSteps,
  PaymentDeliveryCta,
  PaymentDeliveryNav,
  PaymentDeliveryReasons,
  PaymentDeliveryTerms,
  deliveryTermIcons,
  paymentTermIcons,
} from './ui';

export function PaymentDelivery() {
  return (
    <div className="max-w-page relative z-10 mx-auto flex w-full flex-col gap-8 px-4 pt-8 pb-16 md:gap-10 md:px-20 md:pt-10 md:pb-20 lg:gap-14 lg:px-16 lg:pt-12 lg:pb-24">
      <PaymentDeliveryNav />
      <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-6">
        <PaymentDeliveryTerms
          section={paymentTerms}
          icons={paymentTermIcons}
        />
        <PaymentDeliveryTerms
          section={deliveryTerms}
          icons={deliveryTermIcons}
        />
      </div>
      <OrderSteps />
      <PaymentDeliveryReasons />
      <PaymentDeliveryCta />
    </div>
  );
}
