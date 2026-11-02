import { cn } from '@/shared/lib/shadcn/utils';

import type { FooterLinkItem } from '../config/content';
import { FooterLink } from './FooterLink';

type FooterLinksProps = {
  links: readonly FooterLinkItem[];
  className?: string;
};

export function FooterLinks({ links, className }: FooterLinksProps) {
  return (
    <ul className={cn('flex flex-col gap-2.5', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <FooterLink
            href={link.href}
            label={link.label}
          />
        </li>
      ))}
    </ul>
  );
}
