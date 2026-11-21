import { BadgeCheck, ListCheck, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { advantages } from '../config/content';

export const advantageBadgeIcons = {
  oem: BadgeCheck,
  control: ListCheck,
  logistics: Zap,
} as const satisfies Record<(typeof advantages)[number]['id'], LucideIcon>;
