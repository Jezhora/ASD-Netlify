import { footerMobileBrand, footerTabletCopyright } from '../config/content';
import { FooterBrand } from './FooterBrand';
import { FooterMobileContacts } from './FooterMobileContacts';
import { FooterMobileLinks } from './FooterMobileLinks';

export function FooterMobile() {
  return (
    <div className="flex flex-col gap-5 px-4 pt-8 pb-10">
      <FooterBrand
        description={footerMobileBrand.description}
        className="max-w-none gap-2 pb-0"
      />
      <FooterMobileContacts />
      <div className="border-appBorderFooter border-t pt-5">
        <FooterMobileLinks />
      </div>
      <p className="text-appFooterTabletText text-xs leading-4">
        {footerTabletCopyright}
      </p>
    </div>
  );
}
