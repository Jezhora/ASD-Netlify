import { PAGES } from '@/shared/config/pages-url.config';

export type PaymentDeliveryPoint = {
  id: string;
  title: string;
  description: string;
};

export type PaymentDeliveryTermsSection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  items: readonly PaymentDeliveryPoint[];
};

export const paymentDeliveryIntro =
  'Сначала посмотрите оплату и доставку. Ниже — как проходит заказ и что можно согласовать отдельно, если стандартный вариант не подходит.';

export const paymentDeliveryNav = [
  { href: '#payment', label: 'Оплата' },
  { href: '#delivery', label: 'Доставка' },
  { href: '#order', label: 'Как заказать' },
  { href: '#reasons', label: 'Почему мы' },
  { href: '#contact', label: 'Связаться' },
] as const;

export const paymentTerms = {
  id: 'payment',
  eyebrow: 'Оплата',
  title: 'Как можно оплатить',
  description:
    'Работаем с частными покупателями и юридическими лицами. Форму и порядок оплаты согласуем до отгрузки.',
  note: 'Если нужен другой порядок — скажите менеджеру до оплаты. Рассмотрим предложение и ответим, какой вариант можем закрыть.',
  items: [
    {
      id: 'form',
      title: 'Любая удобная форма',
      description: 'Подберём способ оплаты под ваш заказ, а не наоборот.',
    },
    {
      id: 'invoice',
      title: 'Безналичный расчёт с НДС 22%',
      description: 'Выставляем счёт юридическим лицам и ИП.',
    },
    {
      id: 'cash',
      title: 'Наличный расчёт',
      description:
        'Оплата без НДС возможна, если для этого есть законные основания.',
    },
    {
      id: 'documents',
      title: 'Документы для бухгалтерии',
      description: 'Счёт, УПД, договор и сопроводительные документы.',
    },
    {
      id: 'schedule',
      title: 'Порядок под ваш бюджет',
      description: 'Срок и схему оплаты обсуждаем индивидуально.',
    },
    {
      id: 'wholesale',
      title: 'Постоянным клиентам и опту',
      description:
        'Для регулярных поставок и крупных партий есть отдельные условия.',
    },
  ],
} as const satisfies PaymentDeliveryTermsSection;

export const deliveryTerms = {
  id: 'delivery',
  eyebrow: 'Доставка',
  title: 'Как получите заказ',
  description:
    'Склад в Белгороде. Отсюда комплектуем заказ и везём его по России так, чтобы техника меньше стояла.',
  note: 'Бесплатно довозим только до терминала транспортной компании или пункта выдачи. Доставка до двери, своим транспортом и срочная отправка считаются отдельно — стоимость называем до отгрузки.',
  items: [
    {
      id: 'terminal',
      title: 'Бесплатно до терминала или ПВЗ',
      description: 'Довоз до транспортной компании или пункта выдачи — за наш счёт.',
    },
    {
      id: 'express',
      title: 'Экспресс до двери',
      description:
        'Срок и стоимость согласуем отдельно, до того как отправим заказ.',
    },
    {
      id: 'carriers',
      title: 'Перевозчик на ваш выбор',
      description:
        'СДЭК, Деловые Линии, Почта России и другие транспортные компании.',
    },
    {
      id: 'fleet',
      title: 'Свой транспорт',
      description: 'Можем привезти заказ машиной компании.',
    },
    {
      id: 'cargo',
      title: 'Крупный и тяжёлый груз',
      description: 'Организуем перевозку негабаритных и тяжеловесных запчастей.',
    },
    {
      id: 'urgent',
      title: 'Срочный заказ',
      description:
        'Если техника стоит, подберём самый быстрый из возможных способов.',
    },
    {
      id: 'pickup',
      title: 'Самовывоз в Белгороде',
      description: 'Забрать со склада можно по предварительному согласованию.',
    },
    {
      id: 'pack',
      title: 'Упаковка перед отправкой',
      description:
        'Проверяем комплектность и упаковываем деталь так, чтобы она доехала целой.',
    },
  ],
} as const satisfies PaymentDeliveryTermsSection;

export const orderStepsSection = {
  id: 'order',
  eyebrow: 'Порядок работы',
  title: 'Как проходит заказ',
  description:
    'Шесть шагов от заявки до получения. На каждом можно уточнить наличие, цену и срок.',
} as const;

export const orderSteps = [
  {
    id: 'request',
    step: 1,
    title: 'Принимаем заявку',
    description: 'Пришлите артикул, название детали или список нужных запчастей.',
  },
  {
    id: 'match',
    step: 2,
    title: 'Подбираем позиции',
    description: 'Проверяем наличие и совместимость, предлагаем оригинал и аналоги.',
  },
  {
    id: 'agree',
    step: 3,
    title: 'Согласовываем условия',
    description: 'Фиксируем цену, форму оплаты, срок и способ доставки.',
  },
  {
    id: 'pack',
    step: 4,
    title: 'Комплектуем заказ',
    description: 'Проверяем товар, упаковываем и готовим документы.',
  },
  {
    id: 'ship',
    step: 5,
    title: 'Отгружаем',
    description: 'Отправляем выбранным способом или готовим заказ к самовывозу.',
  },
  {
    id: 'track',
    step: 6,
    title: 'Сопровождаем до получения',
    description:
      'Передаём данные для отслеживания и остаёмся на связи, пока груз у вас.',
  },
] as const;

export const reasonsSection = {
  id: 'reasons',
  eyebrow: 'Почему АСД',
  title: 'Что получает клиент',
  description:
    'Нам важно закрыть поставку так, чтобы деталь подошла, документы сошлись, а техника быстрее вышла в работу.',
} as const;

export const paymentDeliveryReasons = [
  {
    id: 'approach',
    title: 'Индивидуальный подход',
    description:
      'Оплату, доставку и комплектацию обсуждаем отдельно, если шаблон вам не подходит.',
  },
  {
    id: 'warehouse',
    title: 'Склад в Белгороде',
    description: 'Заказ комплектуем и отгружаем со своего склада.',
  },
  {
    id: 'support',
    title: 'Подбор по артикулу',
    description:
      'Поможем найти аналог и проверить совместимость по номеру или схеме.',
  },
  {
    id: 'volume',
    title: 'Опт и розница',
    description: 'От одной запчасти до крупной партии.',
  },
  {
    id: 'documents',
    title: 'Понятные документы',
    description: 'Сделка оформляется официально, бухгалтерия получает нужный пакет.',
  },
  {
    id: 'speed',
    title: 'Короче простой',
    description:
      'Срок поставки сокращаем настолько, насколько позволяет наличие и маршрут.',
  },
  {
    id: 'trust',
    title: 'Постоянные хозяйства',
    description:
      'Более 200 предприятий по России берут у нас запчасти на постоянной основе.',
  },
  {
    id: 'partnership',
    title: 'Долгое сотрудничество',
    description: 'Ориентируемся на повторные поставки, а не на разовую продажу.',
  },
] as const;

export const paymentDeliveryCta = {
  id: 'contact',
  eyebrow: 'Ваши задачи — наши решения',
  title: 'Нужны свои условия?',
  description:
    'Срочная доставка, нестандартная оплата или особая комплектация — напишите, что именно нужно. Предложим рабочий вариант до того, как заказ уйдёт со склада.',
  closing:
    'АСД Агроспецдеталь — поставки, в которых заранее понятны оплата, срок и способ получения.',
  hours:
    'Звоните в рабочие часы: пн–пт, 08:00–20:00. Суббота и воскресенье — выходной.',
  phone: {
    href: 'tel:+79290034847',
    label: '+7 (929) 003-48-47',
  },
  email: {
    href: 'mailto:asdparts@mail.ru',
    label: 'asdparts@mail.ru',
  },
  contacts: {
    href: PAGES.CONTACTS,
    label: 'Контакты и реквизиты',
  },
} as const;
