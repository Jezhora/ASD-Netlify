export type ContactsChannelId = 'phone' | 'email' | 'hours' | 'person';

export type ContactsChannelItem = {
  id: ContactsChannelId;
  title: string;
  value: string;
  note: string;
  href?: string;
};

export type ContactsRequisiteId =
  'company' | 'address' | 'inn' | 'settlement' | 'bank' | 'bik';

export type ContactsRequisiteItem = {
  id: ContactsRequisiteId;
  label: string;
  value: string;
  wide?: boolean;
  numeric?: boolean;
};

export const contactsInfo = {
  eyebrow: 'Связь со складом',
  title: 'Как с нами связаться',
  description:
    'Директор — Кайдалов Ю.Ю. Звоните и пишите в рабочие часы: ответим по наличию и поставке в хозяйство.',
} as const;

export const contactsChannels = [
  {
    id: 'phone',
    title: 'Телефон',
    value: '+7 (929) 003-48-47',
    note: 'Звоните с понедельника по пятницу',
    href: 'tel:+79290034847',
  },
  {
    id: 'email',
    title: 'Почта',
    value: 'asdparts@mail.ru',
    note: 'Письмо по запчасти и счёту',
    href: 'mailto:asdparts@mail.ru',
  },
  {
    id: 'hours',
    title: 'Режим работы',
    value: '08:00–20:00',
    note: 'Понедельник–пятница. Суббота и воскресенье — выходной',
  },
  {
    id: 'person',
    title: 'Директор',
    value: 'Кайдалов Ю.Ю.',
    note: 'ООО «АгроСпецДеталь»',
  },
] as const satisfies readonly ContactsChannelItem[];

export const contactsRequisites = {
  eyebrow: 'Для счёта',
  title: 'Реквизиты для оплаты',
  description:
    'ООО «АгроСпецДеталь». Эти данные можно перенести в платёжное поручение.',
  items: [
    {
      id: 'company',
      label: 'Организация',
      value: 'Общество с ограниченной ответственностью «АгроСпецДеталь»',
      wide: true,
    },
    {
      id: 'address',
      label: 'Юридический адрес',
      value:
        '308009, Белгородская обл., г.о. город Белгород, г. Белгород, ул. Победы, д. 69А, кв. 212',
      wide: true,
    },
    { id: 'inn', label: 'ИНН', value: '3100044487', numeric: true },
    {
      id: 'settlement',
      label: 'Расчётный счёт',
      value: '40702810720000201706',
      numeric: true,
    },
    { id: 'bank', label: 'Банк', value: 'ООО «Банк Точка»' },
    { id: 'bik', label: 'БИК', value: '044525104', numeric: true },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ContactsRequisiteItem[];
};

export const contactsForm = {
  eyebrow: 'Сообщение',
  title: 'Написать менеджеру',
  description: 'Оставьте почту, телефон и текст вопроса по запчасти.',
  emailLabel: 'Email',
  emailPlaceholder: 'you@mail.ru',
  phoneLabel: 'Телефон',
  phonePlaceholder: '+7 (900) 000-00-00',
  messageLabel: 'Сообщение',
  messagePlaceholder: 'OEM, модель техники и что нужно привезти',
  submit: 'Отправить сообщение',
} as const;
