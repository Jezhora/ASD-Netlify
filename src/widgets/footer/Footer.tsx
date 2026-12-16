import {
  footerBrand,
  footerColumns,
  footerContactsTitle,
  footerCopyright,
} from './config/content';
import {
  FooterBrand,
  FooterContacts,
  FooterLinks,
  FooterMobile,
  FooterSection,
  FooterTablet,
} from './ui';

export function Footer() {
  return (
    <footer className="bg-appTertiary text-textFooter mt-auto w-full text-sm leading-5.5">
      <div className="bg-appFooterBg text-appFooterMobileText md:hidden">
        <div className="max-w-page mx-auto w-full">
          <FooterMobile />
        </div>
      </div>
      <div className="max-w-page mx-auto hidden w-full px-4 py-8 lg:block lg:px-8 lg:py-16">
        <div className="lg:border-appBorderFooter grid gap-10 lg:grid-cols-4 lg:gap-8 lg:border-b lg:pb-12">
          <FooterBrand description={footerBrand.description} />
          {footerColumns.map((column) => (
            <FooterSection
              key={column.title}
              title={column.title}
            >
              <FooterLinks links={column.links} />
            </FooterSection>
          ))}
          <FooterSection title={footerContactsTitle}>
            <FooterContacts />
          </FooterSection>
        </div>
        <div className="flex items-center justify-between gap-4 border-t pt-6">
          <p className="text-xs leading-4">{footerCopyright}</p>
        </div>
      </div>
      <div className="bg-appFooterBg text-appFooterTabletText hidden text-xs leading-4 md:block lg:hidden">
        <div className="max-w-page mx-auto w-full">
          <FooterTablet />
        </div>
      </div>
    </footer>
  );
}
