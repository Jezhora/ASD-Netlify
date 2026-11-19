import { deliveryHighlights } from '../config/content';
import { deliveryHighlightIcons } from './deliveryHighlightIcons';
import { DeliveryHighlight } from './index';

export function DeliveryHighlights() {
  return (
    <ul className="flex flex-wrap gap-4 pt-3">
      {deliveryHighlights.map((item) => {
        const Icon = deliveryHighlightIcons[item.id];

        return (
          <DeliveryHighlight
            key={item.id}
            label={item.label}
            icon={
              <Icon
                aria-hidden="true"
                className="text-textLight size-5"
              />
            }
          />
        );
      })}
    </ul>
  );
}
