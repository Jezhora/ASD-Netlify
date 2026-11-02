import { Phone, Search } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { quickActions } from './config/actions';
import { QuickActionLink } from './ui';

const quickActionIcons = {
  call: Phone,
  pick: Search,
} as const satisfies Record<(typeof quickActions)[number]['id'], LucideIcon>;

export function QuickActions() {
  return (
    <div className="bg-appPrimary px-4 py-2.5 md:hidden">
      <div className="max-w-page mx-auto flex gap-3">
        {quickActions.map((action) => (
          <QuickActionLink
            key={action.id}
            href={action.href}
            label={action.label}
            icon={quickActionIcons[action.id]}
            className={action.className}
          />
        ))}
      </div>
    </div>
  );
}
