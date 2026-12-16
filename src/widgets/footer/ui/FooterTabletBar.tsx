import { footerTabletCopyright, footerTabletLegal } from '../config/content';
import { FooterLinks } from './FooterLinks';

export function FooterTabletBar() {
  return (
    <div className="text-appFooterTabletText border-appBorderFooter mt-8 flex items-center justify-between gap-4 border-t pt-5">
      <p className="text-xs leading-4">{footerTabletCopyright}</p>
      <FooterLinks
        links={footerTabletLegal}
        className="flex-row gap-6 text-xs leading-4"
      />
    </div>
  );
}
