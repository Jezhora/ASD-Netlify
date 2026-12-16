import type { Metadata } from 'next';

import { ContactsHero } from '@/widgets/contacts-hero/ContactsHero';
import { ContactsInfo } from '@/widgets/contacts-info/ContactsInfo';

export const metadata: Metadata = {
  title: 'Контакты — АСД Агроспецдеталь',
  description:
    'Телефон, почта, режим работы и реквизиты ООО «АгроСпецДеталь». Кайдалов Ю.Ю., asdparts@mail.ru, +7 (929) 003-48-47.',
};

export default function ContactsPage() {
  return (
    <main className="bg-appCatalogBackground flex flex-1 flex-col">
      <ContactsHero />
      <ContactsInfo />
    </main>
  );
}
