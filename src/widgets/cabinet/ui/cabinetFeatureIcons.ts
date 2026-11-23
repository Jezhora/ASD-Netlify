import {
  FileText,
  Headset,
  IdCard,
  MousePointerClick,
  User,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cabinetFeatures, cabinetMobileFeatures } from '../config/content';

export const cabinetFeatureIcons = {
  order: Zap,
  manager: Headset,
  documents: FileText,
} as const satisfies Record<(typeof cabinetFeatures)[number]['id'], LucideIcon>;

export const cabinetTabletFeatureIcons = {
  order: MousePointerClick,
  manager: User,
  documents: FileText,
} as const satisfies Record<(typeof cabinetFeatures)[number]['id'], LucideIcon>;

export const cabinetMobileFeatureIcons = {
  order: MousePointerClick,
  manager: IdCard,
  documents: FileText,
} as const satisfies Record<
  (typeof cabinetMobileFeatures)[number]['id'],
  LucideIcon
>;
