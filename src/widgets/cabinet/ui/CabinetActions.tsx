import { cn } from '@/shared/lib/shadcn/utils';

import { cabinetContent } from '../config/content';
import { CabinetAction } from './index';

type CabinetActionsProps = {
  iconCircle?: boolean;
  className?: string;
  actionClassName?: string;
};

export function CabinetActions({
  iconCircle = true,
  className,
  actionClassName,
}: CabinetActionsProps) {
  return (
    <div className={cn('flex items-stretch gap-3 pt-4 lg:gap-4 lg:pt-5', className)}>
      <CabinetAction
        href={cabinetContent.loginHref}
        label={cabinetContent.loginLabel}
        variant="primary"
        iconCircle={iconCircle}
        className={actionClassName}
      />
      <CabinetAction
        href={cabinetContent.registerHref}
        label={cabinetContent.registerLabel}
        variant="outline"
        className={actionClassName}
      />
    </div>
  );
}
