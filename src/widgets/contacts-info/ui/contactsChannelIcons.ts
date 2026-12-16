import { Clock, Mail, Phone, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { ContactsChannelId } from '../config/content';

export const contactsChannelIcons = {
  phone: Phone,
  email: Mail,
  hours: Clock,
  person: UserRound,
} as const satisfies Record<ContactsChannelId, LucideIcon>;
