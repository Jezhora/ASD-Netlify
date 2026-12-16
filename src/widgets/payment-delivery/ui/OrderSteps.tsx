import { orderSteps, orderStepsSection } from '../config/content';
import { OrderStep } from './OrderStep';

export function OrderSteps() {
  return (
    <section
      id={orderStepsSection.id}
      aria-labelledby="order-title"
      className="flex scroll-mt-6 flex-col gap-5"
    >
      <div className="flex max-w-3xl flex-col gap-2">
        <p className="text-appSecondary text-sm leading-5 font-semibold">
          {orderStepsSection.eyebrow}
        </p>
        <h2
          id="order-title"
          className="text-textPrimary text-2xl leading-8 font-bold tracking-[-0.6px] md:text-4xl md:leading-10"
        >
          {orderStepsSection.title}
        </h2>
        <p className="text-appFooterTabletText text-sm leading-5 md:text-base md:leading-6">
          {orderStepsSection.description}
        </p>
      </div>
      <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {orderSteps.map((step) => (
          <OrderStep
            key={step.id}
            step={step.step}
            title={step.title}
            description={step.description}
          />
        ))}
      </ol>
    </section>
  );
}
