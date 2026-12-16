import {
  BadgeCheck,
  Building,
  FileCheck,
  Gauge,
  Handshake,
  Headset,
  Package,
  Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { paymentDeliveryReasons } from '../config/content';

type ReasonId = (typeof paymentDeliveryReasons)[number]['id'];

export const reasonIcons = {
  approach: Handshake,
  warehouse: Warehouse,
  support: Headset,
  volume: Package,
  documents: FileCheck,
  speed: Gauge,
  trust: Building,
  partnership: BadgeCheck,
} as const satisfies Record<ReasonId, LucideIcon>;
