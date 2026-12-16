export const heroContent = {
  eyebrow: 'Оригинальные и аналоговые запчасти',
  title: 'Claas John Deere',
  subtitle: 'Прямые поставки в сжатые сроки.',
  searchPlaceholder: 'Введите OEM номер (напр. 0000755860, RE504836)',
  searchLabel: 'Найти запчасть',
  imageSrc: '/backgrounds/heroHomeNight.jpg',
} as const;

export const heroHighlights = [
  { id: 'stock', label: 'Более 45,000 в наличии' },
  { id: 'delivery', label: 'Доставка по регионам' },
  { id: 'help', label: 'Помощь в подборе' },
] as const;

export const heroMobileHighlights = heroHighlights.map((item) =>
  item.id === 'stock' ? { ...item, label: '45 000+ на складе' } : item,
);

export const heroTabletContent = {
  eyebrow: 'Оригинальные и аналоговые запчасти',
  titleLead: 'Запасные части для',
  title: 'Claas John Deere',
  subtitle:
    'Прямые поставки в сжатые сроки с гарантией заводского регламента качества для бесперебойной полевой работы.',
  imageSrc: '/backgrounds/heroHomeNight.jpg',
} as const;

export const heroMobileContent = {
  eyebrow: heroContent.eyebrow,
  titleLead: 'Запасные части',
  title: 'Claas & John Deere',
  subtitle:
    'Прямые поставки от производителей в сжатые сроки для комбайнов и тракторов.',
  searchLabel: 'Поиск по OEM или названию детали',
  searchPlaceholder: '0000755860, RE504836...',
  imageSrc: '/backgrounds/heroHomeNight.jpg',
} as const;
