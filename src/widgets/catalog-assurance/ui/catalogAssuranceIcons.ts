import { ShieldCheck, Truck, Warehouse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { CatalogAssuranceId } from '../config/content';

export const catalogAssuranceIcons = {
  quality: ShieldCheck,
  warehouse: Warehouse,
  delivery: Truck,
} as const satisfies Record<CatalogAssuranceId, LucideIcon>;
