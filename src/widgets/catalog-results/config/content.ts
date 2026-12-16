const catalogResultsCount = '12';

export const catalogResultsContent = {
  count: catalogResultsCount,
  title(query: string, group: string) {
    const request = query ? ` по запросу ${query}` : '';

    return `Найдено${request} в группе ${group}`;
  },
  summary(group: string) {
    return `Показаны ${catalogResultsCount} популярных товаров ${group}. При вводе OEM-номера список автоматически фильтруется в реальном времени.`;
  },
};
