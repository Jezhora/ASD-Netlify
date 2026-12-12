export const catalogAssuranceItems = [
  {
    id: 'quality',
    title: 'Качественные запчасти',
    description:
      'Оригинальные и аналоговые запчасти привезем со склада или под заказ',
  },
  {
    id: 'warehouse',
    title: 'Собственный логистический склад',
    description: 'Тысячи позиций в наличии на складах для немедленной отгрузки.',
  },
  {
    id: 'delivery',
    title: 'Бесплатная доставка до терминала',
    description: 'Организуем быструю доставку до ближайшего терминала или до дверей',
  },
] as const;

export type CatalogAssuranceItemData = (typeof catalogAssuranceItems)[number];

export type CatalogAssuranceId = CatalogAssuranceItemData['id'];
