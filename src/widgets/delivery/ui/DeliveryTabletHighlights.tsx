import { deliveryHighlights } from '../config/content';
import { deliveryHighlightIcons } from './deliveryHighlightIcons';
import { DeliveryTabletHighlight } from './index';

export function DeliveryTabletHighlights() {
  return (
    <ul className="grid grid-cols-2 gap-3 pt-[9.2px] pb-[17.2px]">
      {deliveryHighlights.map((item) => {
        const Icon = deliveryHighlightIcons[item.id];

        return (
          <DeliveryTabletHighlight
            key={item.id}
            title={item.tabletTitle}
            description={item.tabletDescription}
            icon={
              <Icon
                aria-hidden="true"
                className="text-textLight size-4 shrink-0"
              />
            }
          />
        );
      })}
    </ul>
  );
}
