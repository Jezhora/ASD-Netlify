import {
  footerTabletBrand,
  footerTabletColumns,
  footerTabletContactsTitle,
} from '../config/content';
import { FooterBrand } from './FooterBrand';
import { FooterLink } from './FooterLink';
import { FooterLinks } from './FooterLinks';
import { FooterSection } from './FooterSection';
import { FooterTabletBar } from './FooterTabletBar';
import { FooterTabletContacts } from './FooterTabletContacts';

const tabletSectionClassName = 'gap-3 pb-0';

export function FooterTablet() {
  return (
    <div className="px-20 py-14">
      <div className="grid grid-cols-4 gap-8">
        <FooterBrand
          description={footerTabletBrand.description}
          className="max-w-none gap-4 pb-0"
          logoClassName="bg-appPrimary px-2.5 py-1.5"
        >
          <FooterLink
            href={footerTabletBrand.note.href}
            label={footerTabletBrand.note.label}
            className="text-textLight hover:text-appPrimary font-medium"
          />
        </FooterBrand>
        {footerTabletColumns.map((column) => (
          <FooterSection
            key={column.title}
            title={column.title}
            className={tabletSectionClassName}
          >
            <FooterLinks links={column.links} />
          </FooterSection>
        ))}
        <FooterSection
          title={footerTabletContactsTitle}
          className={tabletSectionClassName}
        >
          <FooterTabletContacts />
        </FooterSection>
      </div>
      <FooterTabletBar />
    </div>
  );
}
