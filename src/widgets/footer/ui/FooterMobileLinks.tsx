import { footerMobileLinkRows } from '../config/content';
import { FooterLinks } from './FooterLinks';

export function FooterMobileLinks() {
  return (
    <div className="flex flex-col gap-3 text-xs leading-4.5">
      {footerMobileLinkRows.map((row) => (
        <FooterLinks
          key={row[0].href}
          links={row}
          className="flex-row flex-wrap gap-x-5 gap-y-2"
        />
      ))}
    </div>
  );
}
