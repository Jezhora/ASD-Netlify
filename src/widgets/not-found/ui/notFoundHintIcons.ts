import { Search, Warehouse, Wheat } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { NotFoundHintId } from '../config/content';

export const notFoundHintIcons = {
  address: Search,
  catalog: Wheat,
  contacts: Warehouse,
} as const satisfies Record<NotFoundHintId, LucideIcon>;
