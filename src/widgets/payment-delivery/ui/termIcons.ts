import {
  BadgePercent,
  Banknote,
  Boxes,
  CarFront,
  FileText,
  Landmark,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  Timer,
  Truck,
  Wallet,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { deliveryTerms, paymentTerms } from '../config/content';

type PaymentTermId = (typeof paymentTerms.items)[number]['id'];
type DeliveryTermId = (typeof deliveryTerms.items)[number]['id'];

export const paymentTermIcons = {
  form: Wallet,
  invoice: Landmark,
  cash: Banknote,
  documents: FileText,
  schedule: MessagesSquare,
  wholesale: BadgePercent,
} as const satisfies Record<PaymentTermId, LucideIcon>;

export const deliveryTermIcons = {
  terminal: Warehouse,
  express: Zap,
  carriers: Truck,
  fleet: CarFront,
  cargo: Boxes,
  urgent: Timer,
  pickup: MapPin,
  pack: ShieldCheck,
} as const satisfies Record<DeliveryTermId, LucideIcon>;
