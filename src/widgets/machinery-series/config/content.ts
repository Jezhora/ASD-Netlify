export const machinerySeriesContent = {
  eyebrow: 'Специализация склада',
  title: 'Поддерживаемые серии техники',
  note: 'Более 1,200 модификаций в каталоге',
  eyebrowMobile: 'Совместимость',
  titleMobile: 'Поддерживаемая техника',
} as const;

export const machinerySeries = [
  {
    id: 'claas',
    name: 'CLAAS',
    logoSrc: '/brands/Claas.png',
    logoWidth: 171,
    logoHeight: 30,
    nameClassName: 'text-textPrimary',
    lines: ['Lexion (серии 500-800)', 'Tucano (300-580)', 'Axion & Xerion тракторы'],
  },
  {
    id: 'john-deere',
    name: 'JOHN DEERE',
    nameClassName: 'text-appSecondary',
    lines: [
      'Тракторы 6R, 7R, 8R, 9R',
      'Комбайны S600 - S790',
      'Опрыскиватели R-series',
    ],
  },
  {
    id: 'new-holland',
    name: 'NEW HOLLAND & CASE',
    nameClassName: 'text-appFooterBg',
    lines: ['Magnum, Steiger, Puma', 'CR, CX роторные комбайны', 'Жатки и навесное'],
  },
  {
    id: 'lemken',
    name: 'LEMKEN & AMAZONE',
    nameClassName: 'text-appFooterBg',
    lines: [
      'Rubin, Heliodor, Diamant',
      'Сеялки Cirrus & Citan',
      'Разбрасыватели ZA-TS',
    ],
  },
] as const;

export const machinerySeriesMobile = [
  {
    id: 'claas',
    name: 'CLAAS',
    nameClassName: 'text-appFooterBg',
    lines: ['Lexion, Tucano, Mega,', 'Axion, Xerion'],
    note: '18 500+ деталей',
  },
  {
    id: 'john-deere',
    name: 'JOHN DEERE',
    nameClassName: 'text-appSecondary',
    lines: ['Серии 6R, 7R, 8R, 9R,', 'S700, W-серия'],
    note: '24 000+ деталей',
  },
  {
    id: 'new-holland',
    name: 'CASE & NEW HOLLAND',
    nameClassName: 'text-appFooterBg',
    lines: ['Magnum, Steiger, CR,', 'CX комбайны'],
    note: 'Поставки под заказ',
  },
  {
    id: 'lemken',
    name: 'LEMKEN & AMAZONE',
    nameClassName: 'text-appFooterBg',
    lines: ['Почвообработка,', 'сеялки,', 'опрыскиватели'],
    note: 'Расходники и рабочие органы',
  },
] as const;
