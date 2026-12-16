import type { ReactNode } from 'react';

import { CatalogChrome } from './ui/CatalogChrome';

type CatalogLayoutProps = {
  children: ReactNode;
};

export default function CatalogLayout({ children }: CatalogLayoutProps) {
  return (
    <main className="bg-appCatalogBackground flex flex-1 flex-col">
      <CatalogChrome />
      {children}
    </main>
  );
}
