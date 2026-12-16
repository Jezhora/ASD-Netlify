import { FooterLink } from './FooterLink';

type FooterContactPairProps = {
  caption: string;
  href: string;
  label: string;
};

export function FooterContactPair({ caption, href, label }: FooterContactPairProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-appFooterTabletText text-xs leading-4">{caption}</p>
      <FooterLink
        href={href}
        label={label}
        accent
      />
    </div>
  );
}
