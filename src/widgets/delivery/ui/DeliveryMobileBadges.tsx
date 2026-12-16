import { deliveryMobileBadges } from '../config/content';
import { DeliveryMobileBadge } from './index';

export function DeliveryMobileBadges() {
  return (
    <ul className="mb-3 flex flex-wrap gap-1.5">
      {deliveryMobileBadges.map((badge) => (
        <DeliveryMobileBadge
          key={badge.id}
          label={badge.label}
          tone={badge.tone}
        />
      ))}
    </ul>
  );
}
