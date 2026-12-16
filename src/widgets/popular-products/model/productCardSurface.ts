import type { ProductBrand } from './types';

export const productCardBackground = {
  'john-deere': 'bg-appSecondary',
  claas: 'bg-appTertiary',
} as const satisfies Record<ProductBrand, string>;

export const productCardBorder = {
  'john-deere': 'border-appCardBorder',
  claas: 'border-appBorderMobile',
} as const satisfies Record<ProductBrand, string>;

export const productDetailsText = {
  'john-deere': 'text-appSecondary',
  claas: 'text-appTertiary',
} as const satisfies Record<ProductBrand, string>;

export const productMobileDetailsClassName = {
  'john-deere': 'bg-appPrimary text-appSecondary',
  claas: 'bg-textLight text-appStatusCardTextSecondary',
} as const satisfies Record<ProductBrand, string>;

export const productCardShadow = {
  'john-deere': 'shadow-shadowLight',
  claas: '[box-shadow:var(--shadow-soft),var(--shadow-hard)]',
} as const satisfies Record<ProductBrand, string>;
