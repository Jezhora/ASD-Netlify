import { Rocket, ShieldCheck, ShieldHalf } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { advantages } from '../config/content';

export const advantageNoteIcons = {
  oem: ShieldCheck,
  control: ShieldHalf,
  logistics: Rocket,
} as const satisfies Record<(typeof advantages)[number]['id'], LucideIcon>;
