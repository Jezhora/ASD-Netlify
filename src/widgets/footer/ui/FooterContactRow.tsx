import type { LucideIcon } from 'lucide-react';

import { FooterLink } from './FooterLink';

type FooterContactRowProps = {
  icon: LucideIcon;
  label: string;
  href?: string;
  accent?: boolean;
};

export function FooterContactRow({
  icon: Icon,
  label,
  href,
  accent = false,
}: FooterContactRowProps) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon
        aria-hidden="true"
        className="text-appFooterIcon mt-0.5 size-4 shrink-0"
      />
      {href ? (
        <FooterLink
          href={href}
          label={label}
          accent={accent}
        />
      ) : (
        <span>{label}</span>
      )}
    </li>
  );
}
