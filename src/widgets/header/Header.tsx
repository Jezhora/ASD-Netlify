import { Logo } from '@/shared/ui/logo';

import { HeaderAccountLink, HeaderMobileActions, HeaderNav } from './ui';

export function Header() {
  return (
    <header className="border-appBorderTertiary bg-appPrimary relative z-30 w-full border-b md:border-0 md:bg-transparent">
      <div className="max-w-page mx-auto w-full px-4 py-3 md:px-16 md:pt-3 md:pb-2 lg:px-8 lg:pt-4 lg:pb-0">
        <div className="md:bg-appPrimary md:shadow-shadowLight md:backdrop-blur-backdropFilterHeader flex w-full items-center justify-between gap-2 md:px-2 md:py-2.5 lg:gap-4 lg:px-6 lg:py-3.5">
          <Logo />
          <HeaderNav className="hidden md:flex md:flex-1" />
          <HeaderAccountLink className="ml-auto hidden md:inline-flex" />
          <HeaderMobileActions />
        </div>
      </div>
    </header>
  );
}
