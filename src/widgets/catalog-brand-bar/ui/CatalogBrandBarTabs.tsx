import { catalogBrandBarItems } from '../config/content';
import { CatalogBrandBarTab } from './CatalogBrandBarTab';

type CatalogBrandBarTabsProps = {
  activeId: string;
};

export function CatalogBrandBarTabs({ activeId }: CatalogBrandBarTabsProps) {
  return (
    <div className="bg-appButtonLight flex min-w-0 flex-wrap items-center gap-1 rounded-full p-1 md:gap-2">
      {catalogBrandBarItems.map((item) => (
        <CatalogBrandBarTab
          key={item.id}
          href={item.href}
          label={item.label}
          logoSrc={item.logoSrc}
          logoWidth={item.logoWidth}
          logoHeight={item.logoHeight}
          isActive={item.id === activeId}
        />
      ))}
    </div>
  );
}
