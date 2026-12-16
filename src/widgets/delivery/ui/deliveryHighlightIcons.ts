import { Clock, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { deliveryHighlights } from '../config/content';

export const deliveryHighlightIcons = {
  fleet: Truck,
  time: Clock,
} as const satisfies Record<(typeof deliveryHighlights)[number]['id'], LucideIcon>;
