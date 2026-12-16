import { LockKeyhole } from 'lucide-react';

import { cabinetContent } from '../config/content';

export function CabinetMobileBadge() {
  return (
    <p className="backdrop-filter-header bg-appBorderMobile border-appItemBorder text-textLight rounded-sidebar mb-3 flex w-fit items-center gap-1.5 border px-3 py-1.25 text-[11px] leading-[16.5px]">
      <LockKeyhole
        aria-hidden="true"
        className="text-textLight size-3 shrink-0"
      />
      {cabinetContent.eyebrow}
    </p>
  );
}
