import type { ReactNode } from 'react';

type HeroHighlightProps = {
  icon: ReactNode;
  label: string;
};

export function HeroHighlight({ icon, label }: HeroHighlightProps) {
  return (
    <li className="border-appBorderMobile lg:border-appItemBorder bg-appItemBackground text-appPrimary shadow-shadowLight backdrop-blur-12 rounded-sidebar inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-sm leading-5 font-medium lg:rounded-full">
      {icon}
      {label}
    </li>
  );
}
