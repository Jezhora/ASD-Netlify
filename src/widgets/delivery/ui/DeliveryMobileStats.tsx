import { deliveryMobileStats } from '../config/content';
import { DeliveryMobileStat } from './index';

export function DeliveryMobileStats() {
  return (
    <ul className="mb-5 grid grid-cols-2 gap-2">
      {deliveryMobileStats.map((stat) => (
        <DeliveryMobileStat
          key={stat.id}
          value={stat.value}
          caption={stat.caption}
        />
      ))}
    </ul>
  );
}
