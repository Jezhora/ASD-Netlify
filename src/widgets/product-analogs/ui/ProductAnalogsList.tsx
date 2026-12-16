import type { ProductAnalog } from '../config/content';
import { ProductAnalogsCard } from './ProductAnalogsCard';

type ProductAnalogsListProps = {
  items: readonly ProductAnalog[];
};

export function ProductAnalogsList({ items }: ProductAnalogsListProps) {
  return (
    <ul className="mt-2 grid grid-cols-1 gap-3.5 md:mt-0 md:grid-cols-3 lg:gap-6">
      {items.map((analog) => (
        <li
          key={analog.id}
          className="h-full"
        >
          <ProductAnalogsCard analog={analog} />
        </li>
      ))}
    </ul>
  );
}
