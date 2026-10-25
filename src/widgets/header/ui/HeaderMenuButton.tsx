import { Menu, X } from 'lucide-react';

import { cn } from '@/shared/lib/shadcn/utils';
import { iconLinkClassName } from '@/shared/ui/icon-link';

type HeaderMenuButtonProps = {
  isOpen: boolean;
  menuId: string;
  onClick: () => void;
};

export function HeaderMenuButton({
  isOpen,
  menuId,
  onClick,
}: HeaderMenuButtonProps) {
  return (
    <button
      type="button"
      aria-controls={menuId}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
      className={cn(
        iconLinkClassName,
        'bg-textSecondary text-appPrimary hover:bg-appTertiary',
      )}
      onClick={onClick}
    >
      {isOpen ? (
        <X
          aria-hidden="true"
          className="size-5"
        />
      ) : (
        <Menu
          aria-hidden="true"
          className="size-5"
        />
      )}
    </button>
  );
}
