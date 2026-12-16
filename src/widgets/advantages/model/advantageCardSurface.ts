export const advantageCardBackground = {
  brand: 'bg-appSecondary',
  dark: 'bg-appTertiary md:bg-appSecondary lg:bg-appTertiary',
  gradient:
    'bg-appSecondary [background-image:var(--app-advantagesCardGradient)] md:[background-image:none] lg:[background-image:var(--app-advantagesCardGradient)]',
} as const;

export const advantageMarkBackground = {
  oem: 'bg-appAdvantagesMarkBackground',
  control: 'bg-appAdvantagesMarkBackgroundSecondary',
  logistics: 'bg-appAdvantagesMarkBackgroundTertiary',
} as const;

export const advantageNoteColor = {
  oem: 'lg:text-appProductCardText',
  control: 'lg:text-(--app-advantagesCardTextSecondary)',
  logistics: 'lg:text-(--app-advantagesCardTextTertiary)',
} as const;

export const advantageNoteIconColor = {
  oem: 'text-appProductCardText',
  control: 'text-appFooterIcon',
  logistics: 'text-(--app-advantagesMarkIcon)',
} as const;

export const advantageMarkBorder = {
  oem: 'border-(--app-searchBorder)',
  control: 'border-(--app-advantagesMarkBorder)',
  logistics: 'border-(--app-advantagesMarkBorderSecondary)',
} as const;
